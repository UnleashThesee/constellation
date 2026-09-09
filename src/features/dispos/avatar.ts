// Dispos — la photo de profil voyage dans le message du groupe : on la réduit
// à une vignette carrée de quelques kilo-octets avant de l'envoyer.
const SIZE = 128;          // px du côté final
const MAX_BYTES = 24000;   // au-delà, on rebaisse la qualité

/** Fichier image → data-URL JPEG carrée et légère. Rejette si ce n'est pas une image. */
export async function fileToAvatar(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error("Ce fichier n'est pas une image.");
  const bitmap = await loadBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = SIZE; canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error("Impossible de préparer l'image sur cet appareil.");

  // Recadrage centré : on garde le plus grand carré possible de la photo.
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;
  ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, SIZE, SIZE);
  if ('close' in bitmap) bitmap.close();

  let quality = 0.72;
  let url = canvas.toDataURL('image/jpeg', quality);
  while (url.length > MAX_BYTES && quality > 0.3) {
    quality -= 0.12;
    url = canvas.toDataURL('image/jpeg', quality);
  }
  return url;
}

async function loadBitmap(file: File): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === 'function') {
    try { return await createImageBitmap(file); } catch { /* Safari ancien : on retombe sur <img> */ }
  }
  const url = URL.createObjectURL(file);
  try {
    return await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image illisible."));
      img.src = url;
    });
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
}
