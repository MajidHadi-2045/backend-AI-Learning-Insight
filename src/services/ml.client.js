import axios from 'axios';
import config from '../config/index.js';

const ML_SERVICE_URL = config.ML_SERVICE_URL || null;

export async function getPrediction(payload) {
  if (!ML_SERVICE_URL) {
    return {
      insight_type: 'stub',
      payload: { message: 'ml-service not configured; returning stub', input: payload },
      score: 0.0
    };
  }

  const resp = await axios.post(`${ML_SERVICE_URL}/predict`, payload, { timeout: 20000 });
  return resp.data;
}
