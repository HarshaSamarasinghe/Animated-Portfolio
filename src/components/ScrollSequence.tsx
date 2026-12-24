import { useRef } from 'react';
import { useScrollSequence } from '../hooks/useScrollSequence';
import type { ScrollSequenceConfig } from '../engine/types';

export type ScrollSequenceProps = Partial<ScrollSequenceConfig>;

const DEFAULTS: ScrollSequenceConfig = {
  frameCount: 240,
  frameDir: '/image_container',
  filePrefix: 'ezgif-frame-',
  fileExtension: 'jpg',
  padLength: 3,
  smoothing: 10,
};

export function ScrollSequence(props: ScrollSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useScrollSequence(canvasRef, {
    frameCount: props.frameCount ?? DEFAULTS.frameCount,
    frameDir: props.frameDir ?? DEFAULTS.frameDir,
    filePrefix: props.filePrefix ?? DEFAULTS.filePrefix,
    fileExtension: props.fileExtension ?? DEFAULTS.fileExtension,
    padLength: props.padLength ?? DEFAULTS.padLength,
    smoothing: props.smoothing ?? DEFAULTS.smoothing,
    scrollHeightVh: props.scrollHeightVh,
  });

  return <canvas ref={canvasRef} className="scroll-canvas" aria-hidden="true" />;
}
