"use server";

import type { Photo } from "@/lib/galeria";

interface RawPhoto {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

/**
 * Server Action: busca uma página de fotos no Lorem Picsum (gratuito, sem token).
 * Roda no servidor — o navegador não chama a API direto.
 */
export async function getPhotos(page: number): Promise<Photo[]> {
  const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=30`, {
    // A lista muda pouco; uma cache curta evita repetir chamadas.
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Não foi possível carregar as fotos agora.");

  const data: RawPhoto[] = await res.json();
  return (Array.isArray(data) ? data : []).map((p) => ({
    id: p.id,
    author: p.author,
    width: p.width,
    height: p.height,
    sourceUrl: p.download_url,
  }));
}
