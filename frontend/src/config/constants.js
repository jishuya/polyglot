// Voice mapping for TTS
export const VOICE_MAP = {
  English: 'Charon',
  Spanish: 'Kore',
  French: 'Leda',
};

// Supported languages
export const LANGUAGES = ['English', 'Spanish', 'French'];

// Language display codes
export const LANGUAGE_CODES = {
  English: 'EN',
  Spanish: 'ES',
  French: 'FR',
};

// Gemini API endpoints
export const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
export const GEMINI_TEXT_MODEL = 'gemini-2.5-flash-preview-09-2025';
export const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
export const IMAGEN_MODEL = 'imagen-4.0-generate-001';

// API Key - 프로덕션에서는 환경 변수 사용 권장
export const getApiKey = () => import.meta.env.VITE_GEMINI_API_KEY || '';
