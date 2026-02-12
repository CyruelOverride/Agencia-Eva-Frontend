export function generateId(prefix: string): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `${prefix}_${timestamp}_${random}`;
}

export function formatTags(tags: string[]): string {
  return tags.join(', ');
}

export function parseTags(tagsString: string): string[] {
  return tagsString
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0);
}

export function formatImagenes(imagenes: string[]): string {
  return imagenes.join('\n');
}

export function parseImagenes(imagenesString: string): string[] {
  return imagenesString
    .split('\n')
    .map(img => img.trim())
    .filter(img => img.length > 0);
}

