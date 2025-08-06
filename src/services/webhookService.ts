import axios from 'axios';
import { config } from '../config/environment';

interface WebhookPayload {
  user_response: string;
  step: string;
  timestamp: string;
}

interface WebhookResponse {
  success: boolean;
  message: string;
  data: {
    timestamp: string;
    session_id: string;
    [key: string]: any;
  };
}

export const sendToWebhook = async (payload: WebhookPayload): Promise<WebhookResponse> => {
  try {
    if (config.debugMode) {
      console.log('📤 Enviando payload al webhook:', payload);
    }

    const response = await axios.post<WebhookResponse>(config.webhookUrl, payload, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: config.apiTimeout,
    });

    if (config.debugMode) {
      console.log('📥 Respuesta del webhook:', response.data);
    }

    return response.data;
  } catch (error: any) {
    console.error('❌ Error al conectar con el webhook:', error);
    
    if (error.response) {
      // El servidor respondió con un error
      throw new Error(`Error del servidor: ${error.response.status} - ${error.response.data?.message || 'Error desconocido'}`);
    } else if (error.request) {
      // La petición se hizo pero no hubo respuesta
      throw new Error('No se pudo conectar con el servidor. Por favor, verifica tu conexión.');
    } else {
      // Algo salió mal al configurar la petición
      throw new Error('Error al procesar la solicitud.');
    }
  }
};

// Función para validar la conexión con el webhook
export const testWebhookConnection = async (): Promise<boolean> => {
  try {
    const response = await axios.options(config.webhookUrl, {
      timeout: 5000,
    });
    return response.status === 200 || response.status === 204;
  } catch (error) {
    console.error('❌ Error al verificar la conexión:', error);
    return false;
  }
}; 