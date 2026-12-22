import {useCallback, useEffect, useRef, useState} from 'react';

interface SpeechRecognitionAlternative {
  transcript: string;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  0: SpeechRecognitionAlternative;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}

/**
 * Optional browser speech-to-text hook.
 * Only ever invoked after explicit visitor opt-in, because browsers may
 * route speech recognition audio to a vendor speech service.
 */
export function useSpeechTranscript() {
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState<'idle' | 'listening' | 'unsupported' | 'error'>('idle');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const finalChunksRef = useRef<string[]>([]);
  const fullTextRef = useRef<string>('');
  const shouldKeepListeningRef = useRef(false);

  const stopTranscript = useCallback((): string => {
    shouldKeepListeningRef.current = false;
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      try {
        rec.stop();
      } catch {
        try {
          rec.abort();
        } catch {
          // Ignore stop errors
        }
      }
    }
    setStatus('idle');
    return fullTextRef.current.trim();
  }, []);

  const resetTranscript = useCallback(() => {
    stopTranscript();
    finalChunksRef.current = [];
    fullTextRef.current = '';
    setTranscript('');
  }, [stopTranscript]);

  const startTranscript = useCallback(() => {
    resetTranscript();

    const win =
      typeof window !== 'undefined'
        ? (window as unknown as {
            SpeechRecognition?: SpeechRecognitionCtor;
            webkitSpeechRecognition?: SpeechRecognitionCtor;
          })
        : null;
    const Ctor = win?.SpeechRecognition || win?.webkitSpeechRecognition;

    if (!Ctor) {
      setStatus('unsupported');
      return false;
    }

    try {
      const rec = new Ctor();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-IN';

      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? '';
          if (result.isFinal) {
            finalChunksRef.current.push(text.trim());
          } else {
            interim += `${text} `;
          }
        }
        const combined = [...finalChunksRef.current, interim.trim()]
          .filter(Boolean)
          .join(' ');
        fullTextRef.current = combined;
        setTranscript(combined);
      };

      rec.onerror = () => {
        setStatus('error');
      };

      rec.onend = () => {
        if (shouldKeepListeningRef.current) {
          try {
            rec.start();
          } catch {
            shouldKeepListeningRef.current = false;
            setStatus('idle');
          }
        }
      };

      shouldKeepListeningRef.current = true;
      recognitionRef.current = rec;
      rec.start();
      setStatus('listening');
      return true;
    } catch {
      setStatus('error');
      return false;
    }
  }, [resetTranscript]);

  useEffect(() => {
    return () => {
      stopTranscript();
    };
  }, [stopTranscript]);

  return {
    transcript,
    transcriptStatus: status,
    supported: isSpeechRecognitionSupported(),
    startTranscript,
    stopTranscript,
    resetTranscript,
  };
}
