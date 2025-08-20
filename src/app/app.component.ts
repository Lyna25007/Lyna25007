// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientFormComponent } from './components/client-form/client-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ClientFormComponent],  // ← Ajout de ClientFormComponent
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'CLIENT-FORM';

  getCurrentTime() {
    return new Date().toLocaleTimeString();
  }
}
