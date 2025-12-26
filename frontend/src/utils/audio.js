/**
 * PCM to WAV 변환 유틸리티
 * Gemini TTS API에서 반환되는 PCM 데이터를 WAV 형식으로 변환
 */
export const pcmToWav = (pcmBase64, sampleRate = 24000) => {
  const binaryString = window.atob(pcmBase64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);

  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  const buffer = bytes.buffer;
  const wavHeader = new ArrayBuffer(44);
  const wavView = new DataView(wavHeader);

  const writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  // RIFF header
  writeString(wavView, 0, 'RIFF');
  wavView.setUint32(4, 36 + buffer.byteLength, true);
  writeString(wavView, 8, 'WAVE');

  // fmt chunk
  writeString(wavView, 12, 'fmt ');
  wavView.setUint32(16, 16, true);      // Subchunk1Size
  wavView.setUint16(20, 1, true);        // AudioFormat (PCM)
  wavView.setUint16(22, 1, true);        // NumChannels (Mono)
  wavView.setUint32(24, sampleRate, true); // SampleRate
  wavView.setUint32(28, sampleRate * 2, true); // ByteRate
  wavView.setUint16(32, 2, true);        // BlockAlign
  wavView.setUint16(34, 16, true);       // BitsPerSample

  // data chunk
  writeString(wavView, 36, 'data');
  wavView.setUint32(40, buffer.byteLength, true);

  return URL.createObjectURL(new Blob([wavHeader, buffer], { type: 'audio/wav' }));
};

/**
 * 오디오 재생 유틸리티
 */
export const playAudio = (url) => {
  return new Promise((resolve, reject) => {
    const audio = new Audio(url);
    audio.onended = resolve;
    audio.onerror = reject;
    audio.play().catch(reject);
  });
};
