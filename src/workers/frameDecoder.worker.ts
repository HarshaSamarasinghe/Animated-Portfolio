import type { WorkerDecodeRequest, WorkerDecodeResponse } from '../engine/types';

interface PriorityRequestInit extends RequestInit {
  priority?: 'high' | 'auto' | 'low';
}

interface WorkerGlobalScopeLike {
  onmessage: ((event: MessageEvent<WorkerDecodeRequest>) => void) | null;
  postMessage(message: WorkerDecodeResponse, transfer?: Transferable[]): void;
}

const workerScope = self as unknown as WorkerGlobalScopeLike;

workerScope.onmessage = async (event: MessageEvent<WorkerDecodeRequest>) => {
  const { index, url, blob, mode, priority } = event.data;

  try {
    let dataBlob = blob;

    if (!dataBlob) {
      if (!url) {
        throw new Error('Missing URL and Blob for frame decode');
      }

      const init: PriorityRequestInit = {
        mode: 'cors',
        credentials: 'same-origin',
        priority,
      };
      const response = await fetch(url, init);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      dataBlob = await response.blob();
    }

    if (mode === 'fetch-only') {
      workerScope.postMessage({ index, mode, blob: dataBlob });
      return;
    }

    let bitmap: ImageBitmap;
    try {
      bitmap = await createImageBitmap(dataBlob, {
        premultiplyAlpha: 'premultiply',
        colorSpaceConversion: 'default',
      });
    } catch {
      bitmap = await createImageBitmap(dataBlob);
    }

    workerScope.postMessage(
      {
        index,
        mode,
        bitmap,
        blob: blob ? null : dataBlob,
      },
      [bitmap]
    );
  } catch (err) {
    workerScope.postMessage({
      index,
      mode,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
