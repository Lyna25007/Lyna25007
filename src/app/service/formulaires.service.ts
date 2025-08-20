// formulaires.service.ts - VERSION AMÉLIORÉE
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface FormulaireData {
  nom: string;
  email: string;
  nomPere: string;
  prenomPere: string;
  profPere: string;
  nomMere: string;
  prenomMere: string;
  profMere: string;
}

@Injectable({ 
  providedIn: 'root' 
})
export class FormulairesService {
  
  // ✅ URL correcte via API Gateway
  private baseUrl = `${environment.apiUrl}/client-service/api`;
  
  constructor(private http: HttpClient) {
    console.log('🔧 FormulairesService initialized with baseUrl:', this.baseUrl);
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Erreur lors de l\'opération';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Erreur réseau: ${error.error.message}`;
    } else {
      errorMessage = `Erreur serveur: ${error.status} - ${error.message}`;
    }
    
    console.error('❌ FormulairesService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  // ✅ Créer un formulaire pour un client existant
  create(clientId: number | string, data: FormulaireData): Observable<any> {
    const url = `${this.baseUrl}/clients/${clientId}/formulaires`;
    
    console.log('📤 Création formulaire:', { url, clientId, data });
    
    return this.http.post(url, data, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    }).pipe(
      tap(response => console.log('✅ Formulaire créé:', response)),
      catchError(this.handleError.bind(this))
    );
  }

  // ✅ Créer un client avec formulaire en une seule fois
  createClientWithFormulaire(data: FormulaireData): Observable<any> {
    const url = `${this.baseUrl}/clients`;
    
    console.log('📤 Création client avec formulaire:', { url, data });
    
    return this.http.post(url, data, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    }).pipe(
      tap(response => console.log('✅ Client avec formulaire créé:', response)),
      catchError(this.handleError.bind(this))
    );
  }

  // ✅ Récupérer les formulaires d'un client
  getByClient(clientId: number | string): Observable<any> {
    const url = `${this.baseUrl}/clients/${clientId}/formulaires`;
    
    return this.http.get(url).pipe(
      tap(response => console.log('✅ Formulaires récupérés:', response)),
      catchError(this.handleError.bind(this))
    );
  }

  // ✅ Test de connectivité
  testConnection(): Observable<any> {
    const url = `${this.baseUrl}/health`;
    
    return this.http.get(url).pipe(
      tap(response => console.log('✅ Service formulaires accessible:', response)),
      catchError(this.handleError.bind(this))
    );
  }
}