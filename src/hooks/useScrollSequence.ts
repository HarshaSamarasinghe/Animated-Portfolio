import { useEffect, type RefObject } from 'react';
import { FrameCache } from '../engine/frameCache';
import type { ScrollSequenceConfig } from '../engine/types';

export function useScrollSequence(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  config: ScrollSequenceConfig
): void {
  const {
    frameCount,
    frameDir,
    filePrefix,
    fileExtension,
    padLength,
    smoothing,
    scrollHeightVh,
  } = config;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx =
      canvas.getContext('2d', {
        alpha: false,
        desynchronized: true,
        colorSpace: 'srgb',
      }) ??
      canvas.getContext('2d', { alpha: false }) ??
      canvas.getContext('2d');

    if (!ctx) return;

    const prevBodyHeight = document.body.style.height;
    if (typeof scrollHeightVh === 'number') {
      document.body.style.height = `${scrollHeightVh}vh`;
    }

    let targetFrame = 0;
    let currentFrame = 0;
    let scrollDir: 1 | -1 = 1;
    let lastDrawnIndex = -1;
    let rafId: number | null = null;
    let lastTime = 0;

    const normalizedDir = frameDir.replace(/\/+$/, '');
    const getFrameUrl = (index: number): string =>
      `${normalizedDir}/${filePrefix}${String(index + 1).padStart(padLength, '0')}.${fileExtension}`;

    const getTargetFrame = (): number => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      return progress * (frameCount - 1);
    };

    const drawFrame = (targetIdx: number, force = false): void => {
      const idx = cache.findNearestLoaded(targetIdx);
      if (idx === -1) return;
      if (!force && idx === lastDrawnIndex) return;

      const img = cache.getFrame(idx);
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = 'naturalWidth' in img ? img.naturalWidth : img.width;
      const ih = 'naturalHeight' in img ? img.naturalHeight : img.height;
      if (!iw || !ih) return;

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
      lastDrawnIndex = idx;
      cache.markUsed(idx);
    };

    const cache = new FrameCache({
      frameCount,
      getFrameUrl,
      onFrameDecoded: (decodedIndex) => {
        const desired = Math.min(
          frameCount - 1,
          Math.max(0, Math.round(currentFrame))
        );
        if (decodedIndex === desired || lastDrawnIndex === -1) {
          drawFrame(desired);
        }
      },
    });

    const resizeCanvas = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const width = Math.round(window.innerWidth * dpr);
      const height = Math.round(window.innerHeight * dpr);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
      }

      const idx =
        lastDrawnIndex >= 0 ? lastDrawnIndex : Math.round(currentFrame);
      drawFrame(idx, true);
    };

    const tick = (now: number): void => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) < 0.004) {
        currentFrame = targetFrame;
        rafId = null;
        lastTime = 0;
      } else {
        const alpha = 1 - Math.exp(-smoothing * dt);
        currentFrame += diff * alpha;
        rafId = requestAnimationFrame(tick);
      }

      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(currentFrame))
      );
      cache.updateState(currentFrame, targetFrame, scrollDir, lastDrawnIndex);
      drawFrame(frameIndex);

      if (!cache.getFrame(frameIndex)) {
        cache.schedule();
      }
    };

    const onScroll = (): void => {
      const nextTarget = getTargetFrame();
      if (nextTarget !== targetFrame) {
        scrollDir = nextTarget > targetFrame ? 1 : -1;
        targetFrame = nextTarget;
      }
      cache.updateState(currentFrame, targetFrame, scrollDir, lastDrawnIndex);

      if (rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
      cache.schedule();
    };

    const handlePageHide = (): void => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      cache.dispose();
    };

    targetFrame = getTargetFrame();
    currentFrame = targetFrame;
    cache.updateState(currentFrame, targetFrame, scrollDir, lastDrawnIndex);

    resizeCanvas();
    cache.schedule();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pagehide', handlePageHide);
      cache.dispose();
      if (typeof scrollHeightVh === 'number') {
        document.body.style.height = prevBodyHeight;
      }
    };
  }, [
    canvasRef,
    frameCount,
    frameDir,
    filePrefix,
    fileExtension,
    padLength,
    smoothing,
    scrollHeightVh,
  ]);
}
