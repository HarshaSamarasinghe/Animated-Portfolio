import type {
  DecodeMode,
  DrawableFrame,
  FetchPriority,
  WorkerDecodeRequest,
  WorkerDecodeResponse,
} from './types';

interface NavigatorWithMemory extends Navigator {
  readonly deviceMemory?: number;
}

interface WorkerSlot {
  worker: Worker;
  busy: boolean;
  usesNet: boolean;
  currentIndex: number;
}

interface FrameTask {
  index: number;
  mode: DecodeMode;
  priority: FetchPriority;
}

export interface FrameCacheOptions {
  frameCount: number;
  getFrameUrl: (index: number) => string;
  onFrameDecoded: (index: number) => void;
}

const KEYFRAME_STRIDE = 12;
const MAX_NET_CONCURRENCY = 6;

export class FrameCache {
  private readonly frameCount: number;
  private readonly getFrameUrl: (index: number) => string;
  private readonly onFrameDecoded: (index: number) => void;
  private readonly maxBitmaps: number;
  private readonly hotRadius: number;

  private readonly bitmaps: Array<DrawableFrame | null>;
  private readonly blobs: Array<Blob | null>;
  private readonly lastUsed: Float64Array;
  private readonly inFlight = new Set<number>();
  private readonly failed = new Set<number>();

  private workers: WorkerSlot[] = [];
  private useWorkerPool = false;
  private fallbackActive = 0;
  private netInFlight = 0;
  private bitmapCount = 0;
  private useCounter = 0;
  private disposed = false;

  private targetFrame = 0;
  private currentFrame = 0;
  private lastDrawnIndex = -1;
  private scrollDir: 1 | -1 = 1;

  constructor(options: FrameCacheOptions) {
    this.frameCount = options.frameCount;
    this.getFrameUrl = options.getFrameUrl;
    this.onFrameDecoded = options.onFrameDecoded;

    const deviceMem = (navigator as NavigatorWithMemory).deviceMemory ?? 8;
    this.maxBitmaps = deviceMem <= 4 ? 64 : 120;
    this.hotRadius = deviceMem <= 4 ? 20 : 48;

    this.bitmaps = new Array<DrawableFrame | null>(this.frameCount).fill(null);
    this.blobs = new Array<Blob | null>(this.frameCount).fill(null);
    this.lastUsed = new Float64Array(this.frameCount);

    this.useWorkerPool = this.initWorkerPool();
  }

  public updateState(
    currentFrame: number,
    targetFrame: number,
    scrollDir: 1 | -1,
    lastDrawnIndex: number
  ): void {
    this.currentFrame = currentFrame;
    this.targetFrame = targetFrame;
    this.scrollDir = scrollDir;
    this.lastDrawnIndex = lastDrawnIndex;
  }

  public getFrame(index: number): DrawableFrame | null {
    return this.bitmaps[index] ?? null;
  }

  public markUsed(index: number): void {
    this.lastUsed[index] = ++this.useCounter;
    this.lastDrawnIndex = index;
  }

  public findNearestLoaded(targetIdx: number): number {
    if (this.bitmaps[targetIdx]) return targetIdx;
    for (let offset = 1; offset < this.frameCount; offset++) {
      const prev = targetIdx - offset;
      if (prev >= 0 && this.bitmaps[prev]) return prev;
      const next = targetIdx + offset;
      if (next < this.frameCount && this.bitmaps[next]) return next;
    }
    return -1;
  }

  public schedule(): void {
    if (this.disposed) return;

    if (this.useWorkerPool) {
      for (const slot of this.workers) {
        if (slot.busy) continue;
        const allowNet = this.netInFlight < MAX_NET_CONCURRENCY;
        const task = this.pickNextTask(allowNet);
        if (!task) break;

        const cachedBlob = this.blobs[task.index];
        const usesNet = cachedBlob === null;
        if (usesNet && !allowNet) continue;

        slot.busy = true;
        slot.usesNet = usesNet;
        slot.currentIndex = task.index;
        if (usesNet) this.netInFlight++;
        this.inFlight.add(task.index);

        const request: WorkerDecodeRequest = {
          index: task.index,
          url: usesNet ? new URL(this.getFrameUrl(task.index), location.href).href : null,
          blob: cachedBlob,
          mode: task.mode,
          priority: task.priority,
        };
        slot.worker.postMessage(request);
      }
    } else {
      while (this.fallbackActive < MAX_NET_CONCURRENCY) {
        const task = this.pickNextTask(true);
        if (!task || task.mode === 'fetch-only') break;
        this.loadFallbackImage(task.index);
      }
    }
  }

  public dispose(): void {
    this.disposed = true;
    for (const slot of this.workers) {
      slot.worker.terminate();
    }
    this.workers = [];

    for (let i = 0; i < this.frameCount; i++) {
      const frame = this.bitmaps[i];
      if (frame && 'close' in frame && typeof frame.close === 'function') {
        frame.close();
      }
      this.bitmaps[i] = null;
      this.blobs[i] = null;
    }

    this.bitmapCount = 0;
    this.inFlight.clear();
    this.failed.clear();
  }

  private isKeyframe(index: number): boolean {
    return index === 0 || index === this.frameCount - 1 || index % KEYFRAME_STRIDE === 0;
  }

  private needBitmap(index: number, allowNetwork: boolean): boolean {
    if (index < 0 || index >= this.frameCount) return false;
    if (this.bitmaps[index] || this.inFlight.has(index) || this.failed.has(index)) return false;
    if (!this.blobs[index] && !allowNetwork) return false;
    return true;
  }

  private pickNextTask(allowNetwork: boolean): FrameTask | null {
    const target = Math.min(this.frameCount - 1, Math.max(0, Math.round(this.targetFrame)));
    const current = Math.min(this.frameCount - 1, Math.max(0, Math.round(this.currentFrame)));

    // 1. Exact current & target frames
    if (this.needBitmap(current, allowNetwork)) {
      return { index: current, mode: 'decode', priority: 'high' };
    }
    if (this.needBitmap(target, allowNetwork)) {
      return { index: target, mode: 'decode', priority: 'high' };
    }

    // 2. Immediate lookahead in scroll direction + short trailing window
    for (let d = 1; d <= 16; d++) {
      const idx = target + this.scrollDir * d;
      if (this.needBitmap(idx, allowNetwork)) {
        return { index: idx, mode: 'decode', priority: 'high' };
      }
    }
    for (let d = 1; d <= 6; d++) {
      const idx = target - this.scrollDir * d;
      if (this.needBitmap(idx, allowNetwork)) {
        return { index: idx, mode: 'decode', priority: 'high' };
      }
    }

    // 3. Pinned keyframes across the full timeline (coarse -> fine)
    if (this.needBitmap(0, allowNetwork)) {
      return { index: 0, mode: 'decode', priority: 'high' };
    }
    if (this.needBitmap(this.frameCount - 1, allowNetwork)) {
      return { index: this.frameCount - 1, mode: 'decode', priority: 'auto' };
    }
    for (const stride of [KEYFRAME_STRIDE * 2, KEYFRAME_STRIDE]) {
      for (let i = 0; i < this.frameCount; i += stride) {
        if (this.needBitmap(i, allowNetwork)) {
          return { index: i, mode: 'decode', priority: 'auto' };
        }
      }
    }

    // 4. Hot GPU window centered around current scroll position
    for (let d = 1; d <= this.hotRadius; d++) {
      const ahead = target + this.scrollDir * d;
      if (this.needBitmap(ahead, allowNetwork)) {
        return { index: ahead, mode: 'decode', priority: 'auto' };
      }
      const behind = target - this.scrollDir * d;
      if (this.needBitmap(behind, allowNetwork)) {
        return { index: behind, mode: 'decode', priority: 'auto' };
      }
    }

    // 5. Prefetch remaining cold PNGs into compressed Blob cache only
    if (allowNetwork) {
      for (let d = this.hotRadius + 1; d < this.frameCount; d++) {
        const ahead = target + this.scrollDir * d;
        if (
          ahead >= 0 &&
          ahead < this.frameCount &&
          !this.blobs[ahead] &&
          !this.bitmaps[ahead] &&
          !this.inFlight.has(ahead) &&
          !this.failed.has(ahead)
        ) {
          return { index: ahead, mode: 'fetch-only', priority: 'low' };
        }
        const behind = target - this.scrollDir * d;
        if (
          behind >= 0 &&
          behind < this.frameCount &&
          !this.blobs[behind] &&
          !this.bitmaps[behind] &&
          !this.inFlight.has(behind) &&
          !this.failed.has(behind)
        ) {
          return { index: behind, mode: 'fetch-only', priority: 'low' };
        }
      }
    }

    return null;
  }

  private onFrameReady(index: number, bitmap: DrawableFrame | null, blob: Blob | null): void {
    if (this.disposed) {
      if (bitmap && 'close' in bitmap && typeof bitmap.close === 'function') {
        bitmap.close();
      }
      return;
    }

    if (blob && !this.blobs[index]) {
      this.blobs[index] = blob;
    }

    if (bitmap) {
      const existing = this.bitmaps[index];
      if (existing && 'close' in existing && typeof existing.close === 'function') {
        existing.close();
      } else if (!existing) {
        this.bitmapCount++;
      }

      this.bitmaps[index] = bitmap;
      this.lastUsed[index] = ++this.useCounter;
      this.evictIfNeeded(index);
      this.onFrameDecoded(index);
    }
  }

  private evictIfNeeded(protectIndex: number): void {
    const center = Math.round(this.targetFrame);
    const current = Math.round(this.currentFrame);

    while (this.bitmapCount > this.maxBitmaps) {
      let victim = -1;
      let bestDist = -1;
      let oldestUse = Infinity;

      for (let i = 0; i < this.frameCount; i++) {
        if (!this.bitmaps[i]) continue;
        if (
          i === protectIndex ||
          i === this.lastDrawnIndex ||
          i === center ||
          i === current ||
          this.isKeyframe(i)
        ) {
          continue;
        }

        const dist = Math.abs(i - center);
        if (dist > bestDist || (dist === bestDist && this.lastUsed[i] < oldestUse)) {
          bestDist = dist;
          oldestUse = this.lastUsed[i];
          victim = i;
        }
      }

      if (victim === -1) break;
      const frame = this.bitmaps[victim];
      this.bitmaps[victim] = null;
      this.bitmapCount--;
      if (frame && 'close' in frame && typeof frame.close === 'function') {
        frame.close();
      }
    }
  }

  private initWorkerPool(): boolean {
    if (
      typeof Worker !== 'function' ||
      typeof createImageBitmap !== 'function' ||
      location.protocol === 'file:'
    ) {
      return false;
    }

    try {
      const workerCount = Math.min(6, Math.max(2, navigator.hardwareConcurrency || 4));

      for (let i = 0; i < workerCount; i++) {
        const worker = new Worker(
          new URL('../workers/frameDecoder.worker.ts', import.meta.url),
          { type: 'module' }
        );

        const slot: WorkerSlot = {
          worker,
          busy: false,
          usesNet: false,
          currentIndex: -1,
        };

        worker.onmessage = (event: MessageEvent<WorkerDecodeResponse>) => {
          const { index, bitmap, blob, error } = event.data;
          slot.busy = false;
          slot.currentIndex = -1;
          if (slot.usesNet) {
            slot.usesNet = false;
            this.netInFlight = Math.max(0, this.netInFlight - 1);
          }
          this.inFlight.delete(index);

          if (error) {
            this.failed.add(index);
          } else {
            this.onFrameReady(index, bitmap ?? null, blob ?? null);
          }
          this.schedule();
        };

        worker.onerror = () => {
          if (slot.currentIndex !== -1) {
            this.inFlight.delete(slot.currentIndex);
            this.failed.add(slot.currentIndex);
            slot.currentIndex = -1;
          }
          slot.busy = false;
          if (slot.usesNet) {
            slot.usesNet = false;
            this.netInFlight = Math.max(0, this.netInFlight - 1);
          }
          this.schedule();
        };

        this.workers.push(slot);
      }

      return true;
    } catch {
      return false;
    }
  }

  private loadFallbackImage(index: number): void {
    this.fallbackActive++;
    this.inFlight.add(index);

    let settled = false;
    const img = new Image();
    img.decoding = 'async';

    const finish = () => {
      if (settled) return;
      settled = true;
      this.fallbackActive--;
      this.inFlight.delete(index);
      this.onFrameReady(index, img, null);
      this.schedule();
    };

    const fail = () => {
      if (settled) return;
      settled = true;
      this.fallbackActive--;
      this.inFlight.delete(index);
      this.failed.add(index);
      this.schedule();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = fail;
    img.src = this.getFrameUrl(index);
  }
}
