// src/app/types/environment.type.ts
export interface Environment {
  production: boolean;
  apiUrl: string;
  
  endpoints: {
    notificationService: string;
    websocket: string;
  };
  
  websocket: {
    url: string;
    reconnectInterval: number;
    maxReconnectAttempts: number;
  };
  
  services: {
    notificationService: {
      baseUrl: string;
      healthEndpoint: string;
      apiEndpoint: string;
    };
  };
}

// Puis dans vos fichiers environment, ajoutez le type :
// export const environment: Environment = { ... }