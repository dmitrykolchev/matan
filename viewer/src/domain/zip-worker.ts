// the unzip worker: fflate's unzipSync is synchronous and CPU-bound — on the UI
// thread it freezes the reader for seconds on a big archive (a textbook with
// pictures). Here it runs off-thread; the entry map comes back as a structured
// clone and the transfer list moves the archive buffer without a copy.

import { unzipSync } from 'fflate';

self.onmessage = (e: MessageEvent<Uint8Array>) => {
  try {
    const entries = unzipSync(e.data);
    (self as unknown as Worker).postMessage({ entries });
  } catch (err) {
    (self as unknown as Worker).postMessage({ error: String(err) });
  }
};
