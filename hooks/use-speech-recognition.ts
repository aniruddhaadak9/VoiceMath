'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

export type ListeningStatus = 'idle' | 'listening' | 'hearing';

interface UseSpeechRecognitionOptions {
  /** Called once per utterance with the final transcript and its alternatives. */
  onResult?: (transcript: string, alternatives: string[]) => void;
  language?: string;
  /** Stop automatically after this many ms of listening. */
  timeoutMs?: number;
}

const ERROR_MESSAGES: Record<string, string> = {
  'not-allowed': 'Microphone access is blocked. Allow it in your browser settings to answer by voice.',
  'service-not-allowed': 'Speech recognition is disabled in this browser.',
  'no-speech': "I didn't catch anything. Tap the mic and try again.",
  'audio-capture': 'No microphone was found.',
  network: 'Speech recognition needs a network connection in this browser.',
};

function getRecognitionConstructor(): SpeechRecognitionConstructorLike | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.SpeechRecognition ?? window.webkitSpeechRecognition;
}

const noopSubscribe = () => () => {};

export function useSpeechRecognition({
  onResult,
  language = 'en-US',
  timeoutMs = 8000,
}: UseSpeechRecognitionOptions = {}) {
  const [status, setStatus] = useState<ListeningStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [interimTranscript, setInterimTranscript] = useState('');

  // Support can only be known in the browser; during SSR we optimistically assume it.
  const isSupported = useSyncExternalStore(
    noopSubscribe,
    () => Boolean(getRecognitionConstructor()),
    () => true,
  );

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onResultRef = useRef(onResult);

  // Keep the latest callback without restarting recognition on every render.
  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopListening = useCallback(() => {
    clearTimer();
    recognitionRef.current?.stop();
  }, [clearTimer]);

  const startListening = useCallback(() => {
    const Recognition = getRecognitionConstructor();
    if (!Recognition) {
      setError('Voice input is not supported in this browser. You can type your answer instead.');
      return;
    }

    // Never run two recognisers at once.
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    clearTimer();

    const recognition = new Recognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.lang = language;

    recognition.onstart = () => {
      setError(null);
      setInterimTranscript('');
      setStatus('listening');
    };
    recognition.onspeechstart = () => setStatus('hearing');
    recognition.onspeechend = () => setStatus('listening');

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          const alternatives: string[] = [];
          for (let a = 0; a < result.length; a++) alternatives.push(result[a].transcript.trim());
          setInterimTranscript(alternatives[0] ?? '');
          onResultRef.current?.(alternatives[0] ?? '', alternatives);
        } else {
          interim += result[0].transcript;
        }
      }
      if (interim) setInterimTranscript(interim.trim());
    };

    recognition.onerror = (event) => {
      if (event.error === 'aborted') return;
      setError(ERROR_MESSAGES[event.error] ?? 'Something went wrong with voice input. Please try again.');
    };

    recognition.onend = () => {
      clearTimer();
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setStatus('idle');
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setError('Could not start the microphone. Please try again.');
      return;
    }

    timeoutRef.current = setTimeout(() => recognition.stop(), timeoutMs);
  }, [clearTimer, language, timeoutMs]);

  // Release the microphone when the component using the hook unmounts.
  useEffect(() => {
    return () => {
      clearTimer();
      recognitionRef.current?.abort();
      recognitionRef.current = null;
    };
  }, [clearTimer]);

  return {
    status,
    isListening: status !== 'idle',
    isSupported,
    error,
    interimTranscript,
    startListening,
    stopListening,
  };
}
