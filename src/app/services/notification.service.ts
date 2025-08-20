// notification.service.ts - VERSION CORRIGÉE
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  
  // ✅ CORRECTION: URL clearde base pour notification-service
  private baseUrl = environment.notificationService.apiUrl;
  private healthUrl = environment.notificationService.healthUrl;
  
  constructor(private http: HttpClient) {
    console.log('🔧 NotificationService initialized:', {
      baseUrl: this.baseUrl,
      healthUrl: this.healthUrl
    });
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Une erreur est survenue';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Erreur client: ${error.error.message}`;
    } else {
      errorMessage = `Erreur serveur: ${error.status} - ${error.message}`;
    }
    
    console.error('❌ NotificationService Error:', {
      error: errorMessage,
      url: error.url,
      status: error.status
    });
    
    return throwError(() => new Error(errorMessage));
  }

  // ✅ Health check
  checkHealth(): Observable<any> {
    return this.http.get(this.healthUrl)
      .pipe(
        retry(2),
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Test de notification WebSocket
  testNotification(clientId: number): Observable<any> {
    // ✅ CORRECTION: URL correcte sans duplication
    const url = `${this.baseUrl}/test/${clientId}`;
    console.log('🧪 Test notification URL:', url);
    
    return this.http.post(url, {})
      .pipe(
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Envoyer une confirmation manuelle
  sendFormConfirmation(confirmation: any): Observable<any> {
    const url = `${this.baseUrl}/formulaire-confirmation`;
    return this.http.post(url, confirmation)
      .pipe(
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Récupérer une confirmation par requestId
  getConfirmation(requestId: string): Observable<any> {
    const url = `${this.baseUrl}/confirmation/${requestId}`;
    return this.http.get(url)
      .pipe(
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Diffuser un message
  broadcastMessage(message: string, type: string = 'INFO'): Observable<any> {
    const url = `${this.baseUrl}/broadcast`;
    return this.http.post(url, { message, type })
      .pipe(
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Test CORS
  testCors(): Observable<any> {
    const url = `${this.baseUrl}/cors-test`;
    return this.http.get(url)
      .pipe(
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Ping simple
  ping(): Observable<any> {
    const url = `${this.baseUrl}/ping`;
    return this.http.get(url)
      .pipe(
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Statistiques
  getStats(): Observable<any> {
    const url = `${this.baseUrl}/stats`;
    return this.http.get(url)
      .pipe(
        catchError(this.handleError.bind(this))
      );
  }

  // ✅ Informations de service pour debug
  getServiceInfo(): any {
    return {
      baseUrl: this.baseUrl,
      healthUrl: this.healthUrl,
      environment: environment.production ? 'production' : 'development',
      endpoints: {
        test: `${this.baseUrl}/test/{clientId}`,
        health: this.healthUrl,
        ping: `${this.baseUrl}/ping`,
        corsTest: `${this.baseUrl}/cors-test`
      }
    };
  }
}