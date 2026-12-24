export type FetchPriority = 'high' | 'auto' | 'low';

export type DecodeMode = 'decode' | 'fetch-only';

export type DrawableFrame = ImageBitmap | HTMLImageElement;

export interface WorkerDecodeRequest {
  index: number;
  url: string | null;
  blob: Blob | null;
  mode: DecodeMode;
  priority: FetchPriority;
}

export interface WorkerDecodeResponse {
  index: number;
  mode: DecodeMode;
  bitmap?: ImageBitmap;
  blob?: Blob | null;
  error?: string;
}

export interface ScrollSequenceConfig {
  frameCount: number;
  frameDir: string;
  filePrefix: string;
  fileExtension: string;
  padLength: number;
  smoothing: number;
  scrollHeightVh?: number;
}
