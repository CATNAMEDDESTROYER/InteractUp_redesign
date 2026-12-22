import {forwardRef, useImperativeHandle, useRef} from 'react';

export interface SpeakerWaveformHandle {
  drawSamples: (samples: Uint8Array) => void;
  clear: () => void;
}

interface SpeakerWaveformProps {
  reducedMotion: boolean;
}

export const SpeakerWaveform = forwardRef<
  SpeakerWaveformHandle,
  SpeakerWaveformProps
>(function SpeakerWaveform({reducedMotion}, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useImperativeHandle(ref, () => ({
    drawSamples: (samples: Uint8Array) => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return;
      }

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      if (reducedMotion) {
        let sumSq = 0;
        for (let i = 0; i < samples.length; i += 1) {
          const v = (samples[i] - 128) / 128;
          sumSq += v * v;
        }
        const rms = Math.min(1, Math.sqrt(sumSq / samples.length) * 4);
        const barWidth = Math.max(8, rms * width);
        ctx.fillStyle = '#FFB000';
        ctx.fillRect((width - barWidth) / 2, height / 2 - 4, barWidth, 8);
        return;
      }

      ctx.lineWidth = 3;
      ctx.strokeStyle = '#FFB000';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();

      const sliceWidth = width / Math.max(1, samples.length - 1);
      for (let i = 0; i < samples.length; i += 1) {
        const v = (samples[i] - 128) / 128;
        const y = height / 2 + v * (height * 0.44);
        const x = i * sliceWidth;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    },
    clear: () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={56}
      aria-hidden="true"
      className="h-12 w-full max-w-[300px] rounded-xl border border-[#23155B]/15 bg-[#23155B]/5 dark:border-white/15 dark:bg-[#110930]/60"
    />
  );
});
