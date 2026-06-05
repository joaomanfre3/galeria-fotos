"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, Heart, X } from "lucide-react";
import { type Photo, largeUrl } from "@/lib/galeria";

interface LightboxProps {
  photo: Photo | null;
  isFavorite: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleFavorite: () => void;
}

export function Lightbox({
  photo,
  isFavorite,
  onClose,
  onPrev,
  onNext,
  onToggleFavorite,
}: LightboxProps) {
  // Navegação por teclado.
  useEffect(() => {
    if (!photo) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photo, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur"
        >
          {/* Barra superior */}
          <div className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold">{photo.author}</p>
              <p className="text-xs text-white/40">Foto #{photo.id}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={onToggleFavorite}
                aria-label={isFavorite ? "Desfavoritar" : "Favoritar"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Heart size={18} className={isFavorite ? "fill-rose-500 text-rose-500" : ""} />
              </button>
              <a
                href={photo.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baixar / abrir original"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Download size={18} />
              </a>
              <button
                onClick={onClose}
                aria-label="Fechar"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Imagem + setas */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 pb-4">
            <button
              onClick={onPrev}
              aria-label="Anterior"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.img
              key={photo.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              src={largeUrl(photo)}
              alt={`Foto de ${photo.author}`}
              className="max-h-full max-w-full rounded-lg object-contain"
            />

            <button
              onClick={onNext}
              aria-label="Próxima"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
