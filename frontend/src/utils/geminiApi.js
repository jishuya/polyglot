import {
  GEMINI_API_BASE,
  GEMINI_TEXT_MODEL,
  GEMINI_TTS_MODEL,
  IMAGEN_MODEL,
  VOICE_MAP,
  getApiKey
} from '../config/constants';

/**
 * Gemini API를 통해 텍스트 분석 및 어휘 추출
 */
export const extractVocabulary = async (inputText, language) => {
  const apiKey = getApiKey();

  const systemPrompt = `You are an elite language professor for ${language}.
  Analyze the user's text and perform THREE tasks:
  1. Extract ALL vocabulary/idioms/collocations at CEFR B1 level or higher.
  2. Provide a full sentence-by-sentence translation into Korean.
  3. Create a 'Study Report' including a brief summary, 2-3 grammar points found in the text, and any cultural nuances related to the expressions used.

  Response format (JSON):
  {
    "words": [
      { "word": "...", "basic_meaning": "...", "contextual_meaning": "...", "example_phrase": "...", "cefr_level": "..." }
    ],
    "translation": [
      { "original": "...", "translated": "..." }
    ],
    "report": {
      "summary": "Korean summary of the text",
      "grammar_tips": ["Point 1 in Korean", "Point 2 in Korean"],
      "cultural_notes": "Interesting cultural facts or nuances in Korean"
    }
  }
  Ensure high quality and natural phrasing.`;

  const response = await fetch(
    `${GEMINI_API_BASE}/${GEMINI_TEXT_MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: inputText }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }
  );

  const data = await response.json();
  const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!resultText) {
    throw new Error('No response from API');
  }

  return JSON.parse(resultText);
};

/**
 * TTS 발음 생성
 */
export const generateSpeech = async (text, language) => {
  const apiKey = getApiKey();
  const voiceName = VOICE_MAP[language] || 'Kore';

  const response = await fetch(
    `${GEMINI_API_BASE}/${GEMINI_TTS_MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Say naturally in ${language}: ${text}` }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      }),
    }
  );

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
};

/**
 * AI 퀴즈 생성
 */
export const generateQuiz = async (vocabulary, language) => {
  const apiKey = getApiKey();

  const prompt = `Based on these saved vocabulary words for ${language}, create a 5-question multiple choice quiz.
  Words: ${vocabulary.map(v => `${v.word} (${v.basic_meaning})`).join(', ')}

  Response format (JSON):
  {
    "questions": [
      {
        "question": "Choose the correct meaning of the word '...'",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctIndex": 0,
        "explanation": "Brief explanation in Korean"
      }
    ]
  }`;

  const response = await fetch(
    `${GEMINI_API_BASE}/${GEMINI_TEXT_MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }
  );

  const data = await response.json();
  const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!resultText) {
    throw new Error('Failed to generate quiz');
  }

  return JSON.parse(resultText);
};

/**
 * 단어 이미지 생성 (Imagen API)
 */
export const generateWordImage = async (word, meaning, language) => {
  const apiKey = getApiKey();

  const promptText = `A vibrant, clear educational illustration representing the concept of the word '${word}' which means '${meaning}' in the context of learning ${language}. 3D isometric style, bright colors, clean background.`;

  const response = await fetch(
    `${GEMINI_API_BASE}/${IMAGEN_MODEL}:predict?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instances: [{ prompt: promptText }],
        parameters: { sampleCount: 1 },
      }),
    }
  );

  const data = await response.json();

  if (!data.predictions?.[0]?.bytesBase64Encoded) {
    throw new Error('Failed to generate image');
  }

  return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
};
