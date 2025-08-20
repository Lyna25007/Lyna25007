// environment.interface.ts
export interface Environment {
  production: boolean;
  apiGatewayUrl: string;
  apiUrl: string;
  gatewayUrl: string;
  wsUrl: string;
  
  endpoints: {
    clientService: string;
    notificationService: string;
    websocket: string;
  };
  
  clientService: {
    healthUrl: string;
    apiUrl: string;
    baseUrl: string;
  };
  
  notificationService: {
    healthUrl: string;
    apiUrl: string;
    baseUrl: string;
  };
  
  // ✅ Configuration WebSocket structurée (OPTIONNELLE)
  websocket?: {  // ← Notez le "?" qui rend cette propriété optionnelle
    url: string;
    maxReconnectAttempts: number;
    reconnectInterval: number;
    pingInterval: number;
    pongTimeout: number;
    autoReconnect: boolean;
  };
  
  apiTimeout: number;
  debug: boolean;
  enableMockData: boolean;
  
  // Legacy properties
  notificationServiceHealthUrl: string;
  notificationServiceApiUrl: string;
  notificationServiceBaseUrl: string;
  apiGatewayHealthUrl: string;
  
  // ✅ Legacy WebSocket properties
  websocketReconnectInterval: number;
  websocketMaxReconnectAttempts: number;
}