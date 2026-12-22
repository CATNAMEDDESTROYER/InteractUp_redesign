import {useCallback, useEffect, useRef, useState} from 'react';

export type MicStatus =
  | 'idle'
  | 'requesting'
  | 'active'
  | 'denied'
  | 'unsupported';

interface UseMicVolumeResult {
  micStatus: MicStatus;
  startMic: () => Promise<MicStatus>;
  stopMic: () => void;
}

/**
 * Reads live microphone amplitude via the Web Audio API strictly for visual
 * spotlight reactivity. Audio is never recorded, stored, buffered, or uploaded.
 */
export function useMicVolume(
  onLevel: (level: number) => void,
  onWaveform?: (samples: Uint8Array) => void,
): UseMicVolumeResult {
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');

  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const smoothedLevelRef = useRef<number>(0);
  const onLevelRef = useRef(onLevel);
  const onWaveformRef = useRef(onWaveform);
  const activeSessionRef = useRef<number>(0);

  useEffect(() => {
    onLevelRef.current = onLevel;
  }, [onLevel]);

  useEffect(() => {
    onWaveformRef.current = onWaveform;
  }, [onWaveform]);

  const stopMic = useCallback(() => {
    activeSessionRef.current += 1;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch {
        // Already disconnected
      }
      sourceNodeRef.current = null;
    }

    if (analyserRef.current) {
      try {
        analyserRef.current.disconnect();
      } catch {
        // Already disconnected
      }
      analyserRef.current = null;
    }

    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }

    if (audioContextRef.current) {
      const ctx = audioContextRef.current;
      audioContextRef.current = null;
      if (ctx.state !== 'closed') {
        void ctx.close().catch(() => {
          // Ignore close error on already-closed context
        });
      }
    }

    smoothedLevelRef.current = 0;
    onLevelRef.current(0);
    setMicStatus('idle');
  }, []);

  const startMic = useCallback(async (): Promise<MicStatus> => {
    stopMic();
    const sessionId = activeSessionRef.current;

    const AudioCtx =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as unknown as {webkitAudioContext?: typeof AudioContext})
            .webkitAudioContext
        : undefined;

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function' ||
      !AudioCtx
    ) {
      setMicStatus('unsupported');
      return 'unsupported';
    }

    setMicStatus('requesting');

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });
    } catch {
      if (activeSessionRef.current !== sessionId) {
        return 'idle';
      }
      setMicStatus('denied');
      return 'denied';
    }

    // If the user cancelled or the timer already ended while permission dialog was open
    if (activeSessionRef.current !== sessionId) {
      for (const track of stream.getTracks()) {
        track.stop();
      }
      return 'idle';
    }

    try {
      const audioContext = new AudioCtx();
      if (audioContext.state === 'suspended') {
        await audioContext.resume().catch(() => {
          // Continue even if resume rejects
        });
      }

      if (activeSessionRef.current !== sessionId) {
        for (const track of stream.getTracks()) {
          track.stop();
        }
        if (audioContext.state !== 'closed') {
          void audioContext.close().catch(() => {});
        }
        return 'idle';
      }

      const sourceNode = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.65;

      // Intentionally NOT connecting analyser to audioContext.destination (no feedback loop)
      sourceNode.connect(analyser);

      streamRef.current = stream;
      audioContextRef.current = audioContext;
      sourceNodeRef.current = sourceNode;
      analyserRef.current = analyser;

      const buffer = new Uint8Array(analyser.fftSize);

      const measureVolume = () => {
        if (activeSessionRef.current !== sessionId || !analyserRef.current) {
          return;
        }

        analyserRef.current.getByteTimeDomainData(buffer);

        let sumSquares = 0;
        for (let i = 0; i < buffer.length; i += 1) {
          const centered = (buffer[i] - 128) / 128;
          sumSquares += centered * centered;
        }

        const rms = Math.sqrt(sumSquares / buffer.length);
        // Map typical spoken voice RMS (~0.015–0.22) cleanly onto 0..1
        const noiseFloor = 0.012;
        const normalized = Math.min(1, Math.max(0, (rms - noiseFloor) / 0.19));

        const prev = smoothedLevelRef.current;
        const response = normalized > prev ? 0.36 : 0.12;
        const smoothed = prev + (normalized - prev) * response;
        smoothedLevelRef.current = smoothed < 0.004 ? 0 : smoothed;

        onLevelRef.current(smoothedLevelRef.current);
        onWaveformRef.current?.(buffer);
        rafRef.current = requestAnimationFrame(measureVolume);
      };

      setMicStatus('active');
      rafRef.current = requestAnimationFrame(measureVolume);
      return 'active';
    } catch {
      for (const track of stream.getTracks()) {
        track.stop();
      }
      setMicStatus('unsupported');
      return 'unsupported';
    }
  }, [stopMic]);

  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [stopMic]);

  return {micStatus, startMic, stopMic};
}
