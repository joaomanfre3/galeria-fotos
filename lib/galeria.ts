// Tipos e utilidades da galeria — lógica pura, sem React.

export interface Photo {
  id: string;
  author: string;
  /** Largura e altura originais (pra calcular a proporção). */
  width: number;
  height: number;
  /** URL pra baixar/abrir a foto original. */
  sourceUrl: string;
}

/** URL de uma versão da foto no tamanho pedido (Lorem Picsum). */
export function photoUrl(id: string, width: number, height: number): string {
  return `https://picsum.photos/id/${id}/${width}/${height}`;
}

/** Miniatura quadrada pra grade. */
export function thumbUrl(id: string): string {
  return photoUrl(id, 500, 500);
}

/** Versão grande pra tela cheia, respeitando a proporção original. */
export function largeUrl(photo: Photo): string {
  const ratio = photo.height / photo.width;
  const w = 1200;
  return photoUrl(photo.id, w, Math.round(w * ratio));
}

/** Remove acentos pra busca tolerante por autor. */
function normalize(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Filtra fotos pelo nome do autor. */
export function filterByAuthor(photos: Photo[], term: string): Photo[] {
  const q = normalize(term.trim());
  if (!q) return photos;
  return photos.filter((p) => normalize(p.author).includes(q));
}
