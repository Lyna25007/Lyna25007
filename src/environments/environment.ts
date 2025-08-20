// src/environments/environment.ts
export interface AppEnvironment {
  production: boolean;
  debug: boolean;

  apiGatewayUrl: string;
  apiUrl: string;            // client-service API
  wsUrl: string;

  // ✅ AJOUTER (optionnel)
  apiBase?: string; 

  gatewayUrl: string;
  endpoints: {
    clientService: string;
    notificationService: string;
    websocket: string;
  };

  // blocks explicites par service
  clientService: {
    apiUrl: string;
    healthUrl: string;
    baseUrl: string;
  };
  notificationService: {
    apiUrl: string;
    healthUrl: string;
    baseUrl: string;
  };

  websocket: {
    url: string;
    maxReconnectAttempts: number;
    reconnectInterval: number;
    pingInterval: number;
    pongTimeout: number;
    autoReconnect: boolean;
  };

  // legacy (si du code ancien les lit encore)
  websocketReconnectInterval: number;
  websocketMaxReconnectAttempts: number;
  notificationServiceApiUrl?: string;
  notificationServiceHealthUrl?: string;
  notificationServiceBaseUrl?: string;
}

export const environment: AppEnvironment = {
  production: false,
  debug: true,

  // API Gateway
  apiGatewayUrl: 'http://localhost:8080',
  gatewayUrl: 'http://localhost:8080',

  // client-service via gateway
  apiUrl: 'http://localhost:8080/client-service/api',
  apiBase: 'http://localhost:8080/client-service/api',

  // WebSocket via gateway
  wsUrl: 'ws://localhost:8080/ws',

  endpoints: {
    clientService: 'http://localhost:8080/client-service/api',
    notificationService: 'http://localhost:8080/notification-service/api',
    websocket: 'ws://localhost:8080/ws'
  },

  clientService: {
    apiUrl: 'http://localhost:8080/client-service/api',
    healthUrl: 'http://localhost:8080/client-service/health',
    baseUrl: 'http://localhost:8080/client-service'
  },

  notificationService: {
    apiUrl: 'http://localhost:8080/notification-service/api',
    healthUrl: 'http://localhost:8080/notification-service/health',
    baseUrl: 'http://localhost:8080/notification-service'
  },

  websocket: {
    url: 'ws://localhost:8080/ws',
    maxReconnectAttempts: 5,
    reconnectInterval: 5000,
    pingInterval: 30000,
    pongTimeout: 10000,
    autoReconnect: true
  },

  websocketReconnectInterval: 5000,
  websocketMaxReconnectAttempts: 5,

  // legacy mirrors (facultatif)
  notificationServiceApiUrl: 'http://localhost:8080/notification-service/api',
  notificationServiceHealthUrl: 'http://localhost:8080/notification-service/health',
  notificationServiceBaseUrl: 'http://localhost:8080/notification-service'
};
