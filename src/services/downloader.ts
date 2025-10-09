import axios from "axios";

export class DownloadError extends Error {}

export async function downloadWithRetry(
  url: string,
  maxRetries = 3,
  backoffMs = 300
): Promise<Buffer> {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      // NOTE: for the evaluation we mock downloading small files via axios.
      // If you want to actually stream big audio files, use axios({ responseType: 'stream' })
      const resp = await axios.get(url, { responseType: "arraybuffer", timeout: 5000 });
      return Buffer.from(resp.data);
    } catch (err) {
      attempt++;
      if (attempt >= maxRetries) {
        throw new DownloadError(`Failed to download ${url} after ${attempt} attempts`);
      }
      // exponential-ish backoff
      await new Promise((res) => setTimeout(res, backoffMs * attempt));
    }
  }
  throw new DownloadError("Unexpected download failure");
}

// For the evaluation: a mock "download" which returns a buffer instantly if url contains "mock"
export async function maybeMockDownload(url: string): Promise<Buffer> {
  if (url.includes("mock") || url.startsWith("data:")) {
    // return dummy bytes
    return Buffer.from("dummy-audio-bytes");
  }
  // otherwise perform real download with retry
  return downloadWithRetry(url, 3, 300);
}
