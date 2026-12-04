import type { IndianLanguageCode } from '../data/topicExperiences';

let activeAudio: HTMLAudioElement | null = null;
let playSessionId = 0;

export function stopIndianVoice(): void {
  playSessionId += 1;
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.removeAttribute('src');
      activeAudio.load();
    } catch {
      // ignore cleanup errors
    }
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.pause();
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function splitChunksForTts(text: string): string[] {
  const sentences = text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const chunks: string[] = [];
  for (const s of sentences) {
    if (s.length <= 180) {
      chunks.push(s);
    } else {
      for (let i = 0; i < s.length; i += 170) {
        chunks.push(s.slice(i, i + 170));
      }
    }
  }
  return chunks.length > 0 ? chunks : [text.slice(0, 180)];
}

export function playIndianVoice(
  text: string,
  lang: IndianLanguageCode,
  onDone: () => void
): void {
  stopIndianVoice();
  const mySession = ++playSessionId;
  const chunks = splitChunksForTts(text);

  const speakBrowserFallback = (idx: number) => {
    if (playSessionId !== mySession) return;
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      idx >= chunks.length
    ) {
      if (playSessionId === mySession) onDone();
      return;
    }

    const utter = new SpeechSynthesisUtterance(chunks[idx]);
    utter.lang = lang;
    utter.rate = 0.92;
    const allVoices = window.speechSynthesis.getVoices();
    const matched =
      allVoices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      allVoices.find((v) => v.lang.toLowerCase().startsWith(lang.split('-')[0])) ||
      allVoices.find((v) => v.lang.toLowerCase() === 'en-in');
    if (matched) utter.voice = matched;

    utter.onend = () => {
      if (playSessionId === mySession) speakBrowserFallback(idx + 1);
    };
    utter.onerror = () => {
      if (playSessionId === mySession) onDone();
    };

    try {
      window.speechSynthesis.cancel();
      window.setTimeout(() => {
        if (playSessionId === mySession) {
          window.speechSynthesis.resume();
          window.speechSynthesis.speak(utter);
        }
      }, 60);
    } catch {
      if (playSessionId === mySession) onDone();
    }
  };

  const playNextMp3 = (idx: number) => {
    if (playSessionId !== mySession) return;
    if (idx >= chunks.length) {
      onDone();
      return;
    }
    const audio = new Audio(
      `/api/tts?lang=${encodeURIComponent(lang)}&text=${encodeURIComponent(chunks[idx])}`
    );
    activeAudio = audio;
    audio.onended = () => {
      if (playSessionId === mySession) playNextMp3(idx + 1);
    };
    audio.onerror = () => {
      if (playSessionId === mySession) speakBrowserFallback(idx);
    };
    audio.play().catch(() => {
      if (playSessionId === mySession) speakBrowserFallback(idx);
    });
  };

  playNextMp3(0);
}
