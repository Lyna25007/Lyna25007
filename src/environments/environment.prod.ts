// src/environments/environment.prod.ts - VERSION PRODUCTION RESTRUCTURÉE
export const environment = {
  production: true,
  
  // ✅ URLs DE BASE PRINCIPALES
  apiUrl: 'https://your-production-gateway.com/api',
  gatewayUrl: 'https://your-production-gateway.com',
  wsUrl: 'wss://your-production-gateway.com/ws',
  
  // ✅ ENDPOINTS SERVICES
  endpoints: {
    clientService: '/client-service',
    notificationService: '/notification-service',
    websocket: '/ws'
  },
  
  // ✅ URLs COMPLÈTES NOTIFICATION SERVICE
  notificationService: {
    healthUrl: 'https://your-production-gateway.com/notification-service/health',
    apiUrl: 'https://your-production-gateway.com/notification-service/api/notifications',
    baseUrl: 'https://your-production-gateway.com/notification-service'
  },
  
  // ✅ URLs COMPLÈTES CLIENT SERVICE
  clientService: {
    healthUrl: 'https://your-production-gateway.com/client-service/health',
    apiUrl: 'https://your-production-gateway.com/client-service/api',
    baseUrl: 'https://your-production-gateway.com/client-service'
  },
  
  // ✅ API GATEWAY
  apiGateway: {
    url: 'https://your-production-gateway.com',
    healthUrl: 'https://your-production-gateway.com/actuator/health'
  },
  
  // ✅ CONFIGURATION WEBSOCKET
  websocket: {
    url: 'wss://your-production-gateway.com/ws',
    reconnectInterval: 10000,
    maxReconnectAttempts: 3
  },
  
  // ✅ PROPRIÉTÉS LEGACY (pour compatibilité)
  notificationServiceHealthUrl: 'https://your-production-gateway.com/notification-service/health',
  notificationServiceApiUrl: 'https://your-production-gateway.com/notification-service/api/notifications',
  notificationServiceBaseUrl: 'https://your-production-gateway.com/notification-service',
  apiGatewayUrl: 'https://your-production-gateway.com',
  apiGatewayHealthUrl: 'https://your-production-gateway.com/actuator/health',
  websocketReconnectInterval: 10000,
  websocketMaxReconnectAttempts: 3,
  
  // ✅ CONFIGURATION PRODUCTION
  debug: false,
  enableMockData: false,
  apiTimeout: 15000
};