"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Heart, Images, Loader2, Search, TriangleAlert } from "lucide-react";
import { type Photo, filterByAuthor, thumbUrl } from "@/lib/galeria";
import { getPhotos } from "./actions";
import { Lightbox } from "@/components/Lightbox";

const STORAGE_KEY = "galeria-fotos:favoritos";

export default function Home() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Carrega favoritos + primeira página.
  const loadPage = useCallback(async (p: number) => {
    setLoading(true);
    setError(null);
    try {
      const fresh = await getPhotos(p);
      setPhotos((prev) => {
        const seen = new Set(prev.map((x) => x.id));
        return [...prev, ...fresh.filter((x) => !seen.has(x.id))];
      });
    } catch {
      setError("Não foi possível carregar as fotos. Tente de novo.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch {
      /* localStorage indisponível */
    }
    setHydrated(true);
    void loadPage(1);
  }, [loadPage]);

  // Persiste favoritos.
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      /* ignora */
    }
  }, [favorites, hydrated]);

  function loadMore() {
    const next = page + 1;
    setPage(next);
    void loadPage(next);
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  // Lista visível: favoritos (se filtrado) + busca por autor.
  const visible = useMemo(() => {
    const base = onlyFavorites ? photos.filter((p) => favorites.includes(p.id)) : photos;
    return filterByAuthor(base, query);
  }, [photos, favorites, onlyFavorites, query]);

  const lightboxPhoto = lightboxIndex !== null ? visible[lightboxIndex] ?? null : null;

  function move(delta: number) {
    setLightboxIndex((i) => {
      if (i === null || visible.length === 0) return i;
      return (i + delta + visible.length) % visible.length;
    });
  }

  if (!hydrated) return null;

  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-4 px-4 py-6">
      <header className="flex items-center gap-2 px-1">
        <Images size={26} style={{ color: "var(--color-accent)" }} />
        <h1 className="text-2xl font-extrabold tracking-tight">Galeria</h1>
      </header>

      {/* Busca + filtro de favoritos */}
      <div className="flex gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-2xl bg-white/5 px-4 ring-1 ring-white/10">
          <Search size={18} className="text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por autor..."
            className="w-full bg-transparent py-3 text-base outline-none placeholder:text-white/30"
          />
        </div>
        <button
          onClick={() => setOnlyFavorites((v) => !v)}
          aria-label="Filtrar favoritos"
          className={`flex h-12 shrink-0 items-center gap-2 rounded-2xl px-4 font-semibold transition ${
            onlyFavorites ? "text-white" : "bg-white/5 text-white/60 hover:bg-white/10"
          }`}
          style={onlyFavorites ? { backgroundColor: "var(--color-accent)" } : undefined}
        >
          <Heart size={18} className={onlyFavorites ? "fill-white" : ""} />
          {favorites.length}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <TriangleAlert size={16} /> {error}
        </div>
      )}

      {/* Grade */}
      {visible.length === 0 && !loading ? (
        <div className="flex flex-col items-center gap-2 py-20 text-center text-white/40">
          <Images size={30} strokeWidth={1.5} />
          <p className="text-sm">
            {onlyFavorites ? "Você ainda não favoritou nenhuma foto." : "Nenhuma foto encontrada."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {visible.map((photo, i) => {
            const fav = favorites.includes(photo.id);
            return (
              <button
                key={photo.id}
                onClick={() => setLightboxIndex(i)}
                className="group relative aspect-square overflow-hidden rounded-xl bg-card"
                style={{ backgroundColor: "var(--color-card)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbUrl(photo.id)}
                  alt={`Foto de ${photo.author}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                {/* Autor no hover */}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 text-left text-xs font-medium opacity-0 transition group-hover:opacity-100">
                  {photo.author}
                </span>
                {/* Selo de favorito */}
                {fav && (
                  <span className="absolute right-2 top-2">
                    <Heart size={16} className="fill-rose-500 text-rose-500 drop-shadow" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Carregar mais */}
      {!onlyFavorites && !query && (
        <button
          onClick={loadMore}
          disabled={loading}
          className="mx-auto mt-2 flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 font-semibold transition hover:bg-white/20 disabled:opacity-50"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : null}
          {loading ? "Carregando..." : "Carregar mais fotos"}
        </button>
      )}

      <Lightbox
        photo={lightboxPhoto}
        isFavorite={lightboxPhoto ? favorites.includes(lightboxPhoto.id) : false}
        onClose={() => setLightboxIndex(null)}
        onPrev={() => move(-1)}
        onNext={() => move(1)}
        onToggleFavorite={() => lightboxPhoto && toggleFavorite(lightboxPhoto.id)}
      />
    </main>
  );
}
