// Persistent browser-local photo storage backed by IndexedDB (hundreds of MB quota),
// with automatic read migration from any legacy localStorage entries.

const DB_NAME = 'rf_portfolio_photos';
const STORE_NAME = 'photos';
const DB_VERSION = 1;

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadAllStoredPhotos(): Promise<Record<string, string>> {
  const result: Record<string, string> = {};

  // 1. Read any legacy photos saved in localStorage first
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('rf_')) {
        const val = localStorage.getItem(key);
        if (val && val.startsWith('data:image/')) {
          result[key] = val;
        }
      }
    }
  } catch {
    // Ignore storage access errors
  }

  // 2. Read all photos from IndexedDB (overrides legacy if newer)
  const db = await openDb();
  if (!db) return result;

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          if (typeof cursor.key === 'string' && typeof cursor.value === 'string') {
            result[cursor.key] = cursor.value;
          }
          cursor.continue();
        } else {
          resolve();
        }
      };
      req.onerror = () => resolve();
    } catch {
      resolve();
    }
  });

  // 3. Migrate legacy localStorage images into IndexedDB only when IndexedDB write succeeds
  const legacyKeys = Object.keys(result).filter((k) => {
    try {
      return localStorage.getItem(k)?.startsWith('data:image/');
    } catch {
      return false;
    }
  });
  for (const key of legacyKeys) {
    const target = await saveStoredPhoto(key, result[key]);
    if (target === 'idb') {
      try {
        localStorage.removeItem(key);
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  return result;
}

export async function saveStoredPhoto(
  key: string,
  dataUrl: string
): Promise<'idb' | 'local' | 'none'> {
  const db = await openDb();
  if (db) {
    const saved = await new Promise<boolean>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(dataUrl, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
    if (saved) return 'idb';
  }

  // Fallback to localStorage only if IndexedDB is unavailable
  try {
    localStorage.setItem(key, dataUrl);
    return 'local';
  } catch {
    return 'none';
  }
}

export async function deleteStoredPhoto(key: string): Promise<void> {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage access errors
  }

  const db = await openDb();
  if (!db) return;

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

// Downscale very large photos cleanly so dozens of images load instantaneously and stay crisp
export function readAndOptimizeImage(file: File, maxDimension = 1600): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : null;
      if (!rawUrl) {
        reject(new Error('Could not read file.'));
        return;
      }
      // Keep SVG/GIF intact without rasterizing
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
        resolve(rawUrl);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(rawUrl);
      img.onload = () => {
        const { width, height } = img;
        const scale = Math.min(1, maxDimension / Math.max(width, height));
        if (scale >= 1 && file.size < 900 * 1024) {
          resolve(rawUrl);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outputType = file.type === 'image/png' && file.size < 1.5 * 1024 * 1024 ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputType, 0.86));
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}
