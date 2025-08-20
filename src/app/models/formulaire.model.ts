// src/app/models/formulaire.model.ts

export interface FormulaireRequest {
  nomPere: string;
  prenomPere: string;
  profPere: string;
  nomMere: string;
  prenomMere: string;
  profMere: string;
  statutIds: number[];
  acteurIds: number[];
}

// ✅ NOUVEAU: Interface correspondant au FormulaireConfirmationDTO Java
export interface FormulaireConfirmationDTO {
  clientId: number;
  formulaireId?: string;
  status: 'SUCCESS' | 'ERROR' | 'PROCESSING';
  message: string;
  requestId: string;
  timestamp: string;
  nomPere?: string;
  prenomPere?: string;
  nomMere?: string;
  prenomMere?: string;
}

// ✅ Alias pour compatibilité
export interface FormulaireConfirmation extends FormulaireConfirmationDTO {}

export interface Client {
  id: number;
  nom: string;
  email: string;
  dateCreation: string;
  actif: boolean;
}

export interface WebSocketMessage {
  type: string;
  payload: any;
  timestamp: string;
}

export interface NotificationMessage {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

// ✅ NOUVEAU: Interface pour les données de formulaire envoyées
export interface FormulaireSubmissionData {
  clientId: number;
  nom: string;
  email: string;
  nomPere: string;
  prenomPere: string;
  profPere: string;
  nomMere: string;
  prenomMere: string;
  profMere: string;
  timestamp?: string;
  type?: string;
}

// ✅ NOUVEAU: Interface pour la réponse HTTP
export interface FormulaireSubmissionResponse {
  success: boolean;
  message: string;
  requestId: string;
  formulaireId?: string;
  clientId: number;
  timestamp: string;
}