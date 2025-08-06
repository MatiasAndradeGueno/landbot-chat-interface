// Configuración del entorno
export const config = {
  // URL del webhook de n8n
  webhookUrl: process.env.REACT_APP_WEBHOOK_URL || 'https://gueno.app.n8n.cloud/webhook-test/start-registration',
  
  // Timeout para las peticiones (en milisegundos)
  apiTimeout: parseInt(process.env.REACT_APP_API_TIMEOUT || '30000'),
  
  // Modo debug
  debugMode: process.env.REACT_APP_DEBUG_MODE === 'true',
  
  // Ambiente actual
  environment: process.env.NODE_ENV || 'development',
};

// Función para validar la configuración
export const validateConfig = () => {
  if (!config.webhookUrl) {
    console.warn('⚠️ No se ha configurado REACT_APP_WEBHOOK_URL. Usando URL por defecto.');
  }
  
  if (config.debugMode) {
    console.log('🔧 Modo debug activado');
    console.log('📍 Webhook URL:', config.webhookUrl);
    console.log('⏱️ API Timeout:', config.apiTimeout);
  }
};

// Validar configuración al cargar
validateConfig(); 