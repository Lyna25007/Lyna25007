import { Component, signal } from '@angular/core';
import { ClientFormComponent } from './components/client-form/client-form.component';

@Component({
  selector: 'app-root',
  imports: [ClientFormComponent],
  template: `
    <div style="min-height: 100vh; background: #f9fafb;">
      <nav style="background: white; padding: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
        <h1 style="margin: 0; color: #1f2937; font-size: 1.5rem;">Client Form App</h1>
      </nav>
      <main style="padding: 2rem;">
        <app-client-form></app-client-form>
      </main>
    </div>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client-form');
}