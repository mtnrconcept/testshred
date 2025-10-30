export interface UploadOptions { onProgress?: (p: number) => void }

export async function uploadMedia(file: File, opts: UploadOptions = {}): Promise<{ url: string }> {
  const chunkSize = 256 * 1024;
  let uploaded = 0;
  while (uploaded < file.size) {
    const next = Math.min(chunkSize, file.size - uploaded);
    // simulate chunk upload
    await new Promise((r) => setTimeout(r, 10));
    uploaded += next;
    const p = Math.floor((uploaded / file.size) * 100);
    opts.onProgress?.(p);
  }
  return { url: URL.createObjectURL(file) };
}
