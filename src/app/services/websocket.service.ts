import { Injectable, OnDestroy } from '@angular/core';
import { Client, StompConfig, IMessage, StompSubscription } from '@stomp/stompjs';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService implements OnDestroy {
  private stompClient!: Client;
  private connectionStatus = new BehaviorSubject<boolean>(false);
  private subscriptions = new Map<string, StompSubscription>();
  
  // ✅ Configuration WebSocket avec fallbacks robustes
  private readonly wsUrl = this.getWebSocketUrl();
  private readonly reconnectDelay = this.getReconnectDelay();
  private readonly maxReconnectAttempts = this.getMaxReconnectAttempts();
  
  private reconnectAttempts = 0;
  private isManualDisconnect = false;

  constructor() {
    console.log('🔧 WebSocketService initialized with URL:', this.wsUrl);
    this.validateConfiguration();
    this.initializeWebSocketConnection();
  }

  // ✅ Méthodes pour obtenir la configuration WebSocket avec fallbacks complets
  private getWebSocketUrl(): string {
    // Priorité: websocket.url > wsUrl > construction depuis apiUrl/gatewayUrl
    let url = environment.websocket?.url || 
              environment.wsUrl;
    
    if (!url) {
      // Construire depuis apiUrl ou gatewayUrl
      const baseUrl = environment.apiUrl || 
                      environment.gatewayUrl || 
                      environment.apiGatewayUrl || 
                      'http://localhost:8080';
      url = baseUrl.replace('http', 'ws') + '/ws';
    }
    
    // ✅ Validation de l'URL
    if (!url.startsWith('ws://') && !url.startsWith('wss://')) {
      console.warn('⚠️ URL WebSocket invalide, utilisation du fallback');
      url = 'ws://localhost:8080/ws';
    }
    
    return url;
  }

  private getReconnectDelay(): number {
    return environment.websocket?.reconnectInterval || 
           environment.websocketReconnectInterval || 
           5000;
  }

  private getMaxReconnectAttempts(): number {
    return environment.websocket?.maxReconnectAttempts || 
           environment.websocketMaxReconnectAttempts || 
           5;
  }

  // ✅ Validation de la configuration
  private validateConfiguration(): void {
    if (!this.wsUrl) {
      console.error('❌ URL WebSocket manquante dans la configuration');
      return;
    }
    
    console.log('✅ Configuration WebSocket valide:', {
      wsUrl: this.wsUrl,
      reconnectDelay: this.reconnectDelay,
      maxReconnectAttempts: this.maxReconnectAttempts
    });
  }

  private initializeWebSocketConnection(): void {
    // ✅ Vérifier si on est dans un environnement browser
    if (typeof window === 'undefined' || typeof WebSocket === 'undefined') {
      console.warn('⚠️ WebSocket non supporté dans cet environnement');
      return;
    }

    const stompConfig: StompConfig = {
      // ✅ CORRECTION CRITIQUE: brokerURL doit être défini
      brokerURL: this.wsUrl,
      
      // ✅ Headers de connexion
      connectHeaders: {
        'X-Client-Type': 'angular-frontend',
        'X-Client-Version': '1.0.0'
      },
      
      // ✅ Debug conditionnel
      debug: (str) => {
        if (!environment.production && environment.debug) {
          console.log('🔍 STOMP Debug:', str);
        }
      },
      
      // ✅ Configuration reconnexion
      reconnectDelay: this.reconnectDelay,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      
      // ✅ Factory WebSocket avec validation
      webSocketFactory: () => {
        try {
          console.log('🔌 Création WebSocket vers:', this.wsUrl);
          return new WebSocket(this.wsUrl);
        } catch (error) {
          console.error('❌ Erreur création WebSocket:', error);
          throw error;
        }
      },
      
      // ✅ Gestionnaires d'erreurs améliorés
      onWebSocketError: (error) => {
        console.error('❌ WebSocket Error:', error);
        this.connectionStatus.next(false);
      },
      
      onUnhandledMessage: (message) => {
        if (environment.debug) {
          console.warn('⚠️ Message non géré:', message.body);
        }
      },
      
      onUnhandledReceipt: (receipt) => {
        if (environment.debug) {
          console.warn('⚠️ Receipt non géré:', receipt);
        }
      },
      
      onUnhandledFrame: (frame) => {
        if (environment.debug) {
          console.warn('⚠️ Frame non gérée:', frame.command);
        }
      }
    };

    // ✅ Validation avant création du client
    if (!stompConfig.brokerURL) {
      console.error('❌ brokerURL manquant dans la configuration STOMP');
      return;
    }

    this.stompClient = new Client(stompConfig);

    // ✅ Gestionnaires d'événements
    this.stompClient.onConnect = (frame) => {
      console.log('✅ WebSocket connecté:', {
        
      });
      this.connectionStatus.next(true);
      this.reconnectAttempts = 0;
    };

    this.stompClient.onDisconnect = (frame) => {
      //console.log('🔌 WebSocket déconnecté:', frame?.reason || 'Unknown reason');
      this.connectionStatus.next(false);
      this.subscriptions.clear();
      
      // ✅ Reconnexion automatique si pas déconnexion manuelle
      if (!this.isManualDisconnect && this.reconnectAttempts < this.maxReconnectAttempts) {
        this.scheduleReconnect();
      }
    };

    this.stompClient.onStompError = (frame) => {
      console.error('❌ Erreur STOMP:', {
       
        body: frame.body
      });
      this.connectionStatus.next(false);
    };

    this.stompClient.onWebSocketError = (error) => {
      console.error('❌ Erreur WebSocket:', error);
      this.connectionStatus.next(false);
    };

    this.stompClient.onWebSocketClose = (event) => {
      console.log('🔌 WebSocket fermé:', {
        code: event.code,
        reason: event.reason,
        wasClean: event.wasClean
      });
      this.connectionStatus.next(false);
    };
  }

  private scheduleReconnect(): void {
    this.reconnectAttempts++;
    const delay = Math.min(this.reconnectDelay * this.reconnectAttempts, 30000); // Max 30s
    
    console.log(`🔄 Tentative de reconnexion ${this.reconnectAttempts}/${this.maxReconnectAttempts} dans ${delay}ms`);
    
    setTimeout(() => {
      if (!this.isManualDisconnect) {
        this.connect();
      }
    }, delay);
  }

  connect(): void {
    this.isManualDisconnect = false;
    
    if (!this.stompClient) {
      console.error('❌ StompClient non initialisé');
      this.initializeWebSocketConnection();
      return;
    }
    
    if (!this.stompClient.active) {
      console.log('🔄 Connexion WebSocket vers:', this.wsUrl);
      try {
        this.stompClient.activate();
      } catch (error) {
        console.error('❌ Erreur lors de la connexion:', error);
      }
    } else {
      console.log('ℹ️ WebSocket déjà connecté');
    }
  }

  disconnect(): void {
    this.isManualDisconnect = true;
    
    if (this.stompClient?.active) {
      console.log('🔄 Déconnexion WebSocket...');
      try {
        this.stompClient.deactivate();
      } catch (error) {
        console.error('❌ Erreur lors de la déconnexion:', error);
      }
    }
  }

  subscribe(destination: string, callback: (message: IMessage) => void): StompSubscription | undefined {
    if (!this.stompClient?.connected) {
      console.warn('⚠️ WebSocket non connecté, impossible de s\'abonner à:', destination);
      return undefined;
    }
    
    try {
      console.log(`📡 Abonnement à: ${destination}`);
      const subscription = this.stompClient.subscribe(destination, callback);
      this.subscriptions.set(destination, subscription);
      return subscription;
    } catch (error) {
      console.error('❌ Erreur lors de l\'abonnement:', error);
      return undefined;
    }
  }

  // ✅ Abonnement avec attente de connexion
  subscribeWhenConnected(destination: string, callback: (message: IMessage) => void): Promise<StompSubscription> {
    return new Promise((resolve, reject) => {
      if (this.stompClient?.connected) {
        try {
          const subscription = this.stompClient.subscribe(destination, callback);
          this.subscriptions.set(destination, subscription);
          resolve(subscription);
        } catch (error) {
          reject(error);
        }
      } else {
        const timeout = setTimeout(() => {
          connectionSub.unsubscribe();
          reject(new Error('Timeout: WebSocket non connecté après 15 secondes'));
        }, 15000);

        const connectionSub = this.connectionStatus.subscribe(connected => {
          if (connected && this.stompClient?.connected) {
            clearTimeout(timeout);
            connectionSub.unsubscribe();
            try {
              const subscription = this.stompClient.subscribe(destination, callback);
              this.subscriptions.set(destination, subscription);
              resolve(subscription);
            } catch (error) {
              reject(error);
            }
          }
        });

        // Démarrer la connexion si pas active
        if (!this.stompClient?.active) {
          this.connect();
        }
      }
    });
  }

  unsubscribe(destination: string): void {
    const subscription = this.subscriptions.get(destination);
    if (subscription) {
      try {
        subscription.unsubscribe();
        this.subscriptions.delete(destination);
        console.log(`❌ Désabonnement de: ${destination}`);
      } catch (error) {
        console.error('❌ Erreur lors du désabonnement:', error);
      }
    }
  }

  send(destination: string, body?: string, headers?: any): void {
    if (this.stompClient?.connected) {
      try {
        this.stompClient.publish({
          destination,
          body,
          headers: {
            'content-type': 'application/json',
            ...headers
          }
        });
        console.log(`📤 Message envoyé à: ${destination}`);
      } catch (error) {
        console.error('❌ Erreur lors de l\'envoi:', error);
      }
    } else {
      console.warn('⚠️ WebSocket non connecté, impossible d\'envoyer le message vers:', destination);
    }
  }

  // ✅ Observables et getters
  isConnected(): Observable<boolean> {
    return this.connectionStatus.asObservable();
  }

  get connected(): boolean {
    return this.stompClient?.connected || false;
  }

  get active(): boolean {
    return this.stompClient?.active || false;
  }

  // ✅ Informations de debug
  getConnectionInfo(): any {
    return {
      wsUrl: this.wsUrl,
      connected: this.connected,
      active: this.active,
      reconnectAttempts: this.reconnectAttempts,
      subscriptionsCount: this.subscriptions.size,
      subscriptions: Array.from(this.subscriptions.keys()),
      configuration: {
        reconnectDelay: this.reconnectDelay,
        maxReconnectAttempts: this.maxReconnectAttempts
      }
    };
  }

  // ✅ Reconnexion forcée
  reconnect(): void {
    console.log('🔄 Reconnexion forcée...');
    this.disconnect();
    setTimeout(() => {
      this.connect();
    }, 1000);
  }

  // ✅ Test de connectivité
  async testConnection(): Promise<boolean> {
    return new Promise((resolve) => {
      if (this.connected) {
        resolve(true);
        return;
      }

      const timeout = setTimeout(() => {
        subscription.unsubscribe();
        resolve(false);
      }, 10000);

      const subscription = this.connectionStatus.subscribe(connected => {
        if (connected) {
          clearTimeout(timeout);
          subscription.unsubscribe();
          resolve(true);
        }
      });

      if (!this.active) {
        this.connect();
      }
    });
  }

  // ✅ Nettoyage
  ngOnDestroy(): void {
    console.log('🧹 Nettoyage WebSocketService...');
    this.subscriptions.forEach(subscription => {
      try {
        subscription.unsubscribe();
      } catch (error) {
        console.warn('⚠️ Erreur lors du nettoyage:', error);
      }
    });
    this.subscriptions.clear();
    this.disconnect();
  }
}