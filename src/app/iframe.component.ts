// iframe.component.ts
import { Component, Input, OnInit, ElementRef, ViewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-iframe',
  template: `
    <div class="iframe-container" [style.height]="height" [style.width]="width">
      <iframe 
        #iframeRef
        [src]="safeUrl" 
        [style.width]="width"
        [style.height]="height"
        [attr.frameborder]="frameborder"
        [attr.allowfullscreen]="allowfullscreen"
        [attr.sandbox]="sandbox"
        (load)="onIframeLoad()"
        (error)="onIframeError($event)"
        class="responsive-iframe">
      </iframe>
      
      <!-- Loading indicator -->
      <div ngIf="isLoading" class="loading-overlay">
        <div class="spinner"></div>
        <p>Chargement en cours...</p>
      </div>
      
      <!-- Error display -->
      <div ngIf="hasError" class="error-overlay">
        <p>❌ Erreur lors du chargement de l'iframe</p>
        <button (click)="retry()" class="retry-btn">Réessayer</button>
      </div>
    </div>
  `,
  styles: [`
    .iframe-container {
      position: relative;
      display: block;
      overflow: hidden;
    }
    
    .responsive-iframe {
      border: none;
      width: 100%;
      height: 100%;
    }
    
    .loading-overlay, .error-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background: rgba(255, 255, 255, 0.9);
      z-index: 10;
    }
    
    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #3498db;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 2s linear infinite;
      margin-bottom: 10px;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .retry-btn {
      padding: 8px 16px;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      margin-top: 10px;
    }
    
    .retry-btn:hover {
      background: #2980b9;
    }
  `]
})
export class IframeComponent implements OnInit {
  @Input() src: string = '';
  @Input() width: string = '100%';
  @Input() height: string = '500px';
  @Input() frameborder: string = '0';
  @Input() allowfullscreen: boolean = false;
  @Input() sandbox: string = 'allow-scripts allow-same-origin allow-forms';
  
  @ViewChild('iframeRef', { static: false }) iframeRef!: ElementRef<HTMLIFrameElement>;
  
  safeUrl: SafeResourceUrl | null = null;
  isLoading: boolean = true;
  hasError: boolean = false;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.updateSafeUrl();
  }

  private updateSafeUrl(): void {
    if (this.src) {
      try {
        this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.src);
        this.isLoading = true;
        this.hasError = false;
      } catch (error) {
        console.error('❌ Erreur lors de la création de l\'URL sécurisée:', error);
        this.hasError = true;
        this.isLoading = false;
      }
    }
  }

  onIframeLoad(): void {
    console.log('✅ Iframe chargée avec succès');
    this.isLoading = false;
    this.hasError = false;
  }

  onIframeError(event: any): void {
    console.error('❌ Erreur lors du chargement de l\'iframe:', event);
    this.isLoading = false;
    this.hasError = true;
  }

  retry(): void {
    this.updateSafeUrl();
  }

  // ✅ Méthodes utilitaires pour communiquer avec l'iframe
  sendMessage(message: any, targetOrigin: string = '*'): void {
    if (this.iframeRef?.nativeElement?.contentWindow) {
      this.iframeRef.nativeElement.contentWindow.postMessage(message, targetOrigin);
    }
  }

  // ✅ Recharger l'iframe
  reload(): void {
    if (this.iframeRef?.nativeElement) {
      this.iframeRef.nativeElement.src = this.iframeRef.nativeElement.src;
    }
  }

  // ✅ Obtenir l'élément iframe
  getIframeElement(): HTMLIFrameElement | null {
    return this.iframeRef?.nativeElement || null;
  }
}