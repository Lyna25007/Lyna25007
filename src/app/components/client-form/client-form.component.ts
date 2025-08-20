import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ClientService, CreateFormulaireDto } from '../../services/client.service';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './client-form.component.html'
})


export class ClientFormComponent implements OnInit {

  clientId!: number;

  


  submitting = false;
  successMsg = '';
  errorMsg = '';
  notifications: string[] = [];

  // Id client sélectionné : adapte selon ta logique
  constructor(private fb: FormBuilder, private clientService: ClientService) {
    this.clientId = this.randomInt(1, 700); // ← clientId aléatoire 1..700
  }

  private randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  clientForm!: FormGroup;

  ngOnInit(): void {
    this.clientForm = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      nomPere: ['', Validators.required],
      prenomPere: ['', Validators.required],
      profPere: ['', Validators.required],
      nomMere: ['', Validators.required],
      prenomMere: ['', Validators.required],
      profMere: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.successMsg = '';
    this.errorMsg = '';
    if (this.clientForm.invalid) return;

    const v = this.clientForm.value;
    const dto: CreateFormulaireDto = {
      nomPere: v.nomPere!,
      prenomPere: v.prenomPere!,
      profPere: v.profPere!,
      nomMere: v.nomMere!,
      prenomMere: v.prenomMere!,
      profMere: v.profMere!,
      statutIds: [1],   // INITIAL
      acteurIds: []     // vide
    };

    this.submitting = true;
    this.clientService.createFormulaire(this.clientId, dto).subscribe({
      next: (formulaire) => {
        this.submitting = false;
        this.successMsg = `✅ Formulaire ${formulaire.id} créé pour le client ${formulaire.clientId}.`;
        this.notifications.unshift(this.successMsg);
        this.clientForm.markAsPristine();
      },
      error: (err: HttpErrorResponse) => {
        this.submitting = false;
        this.errorMsg = `❌ Échec création formulaire: ${err.status} ${err.statusText}`;
        this.notifications.unshift(this.errorMsg);
      }
    });
  }

  isInvalid(control: string): boolean {
    const c = this.clientForm.get(control);
    return !!c && c.touched && c.invalid;
  }

  // Placeholders WebSocket
  isWebSocketConnected(): boolean { return true; }
  getWebSocketStatus(): string { return 'connecté'; }
  testWebSocketConnection(): void { this.notifications.unshift('🔌 Test WebSocket'); }
}
