import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // ajuste le chemin si besoin

export interface CreateFormulaireDto {
  nomPere: string;
  prenomPere: string;
  profPere: string;
  nomMere: string;
  prenomMere: string;
  profMere: string;
  statutIds: number[];   // ex: [1]
  acteurIds: number[];   // ex: []
}

export interface Formulaire {
  id: number;
  clientId: number;
  // … ajoute les autres champs retournés par l’API si utiles
}

@Injectable({ providedIn: 'root' })
export class ClientService {
  private readonly baseUrl = environment.apiBase; // '/client-service/api' via proxy

  constructor(private http: HttpClient) {}

  createFormulaire(clientId: number, payload: CreateFormulaireDto): Observable<Formulaire> {
    return this.http.post<Formulaire>(`${this.baseUrl}/clients/${clientId}/formulaires`, payload);
  }
}
