import { useState, useCallback } from 'react';
import { generateSpeech } from '../utils/geminiApi';
import { pcmToWav, playAudio } from '../utils/audio';

/**
 * TTS (Text-to-Speech) 재생 훅
 */
export const useTTS = () => {
  const [playingId, setPlayingId] = useState(null);

  const playPronunciation = useCallback(async (text, id, language) => {
    if (playingId) return;

    setPlayingId(id);

    try {
      const audioData = await generateSpeech(text, language);

      if (audioData) {
        const wavUrl = pcmToWav(audioData);
        await playAudio(wavUrl);
      }
    } catch (err) {
      console.error('TTS Error:', err);
    } finally {
      setPlayingId(null);
    }
  }, [playingId]);

  return { playingId, playPronunciation };
};

export default useTTS;
