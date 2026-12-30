"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ZoomIn } from 'lucide-react';

export const GaleriaLookbook = ({ 
  fotos, 
  esOscuro = false, 
  permitirZoom = true,
  titulo = "Nuestra Galería",
  subtitulo = "Momentos Especiales",
  estilo 
}: { 
  fotos?: string[], 
  esOscuro?: boolean, 
  permitirZoom?: boolean,
  titulo?: string,
  subtitulo?: string,
  estilo?: any 
}) => {
  const [fotoModal, setFotoModal] = useState<string | null>(null);
  if (!fotos || fotos.length === 0) return null;

  const acento = estilo?.acento || (esOscuro ? "text-[#D4AF37]" : "text-[#C5A880]");
  const borde = estilo?.bordeAcento || (esOscuro ? "border-white/10" : "border-white");

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
        className="px-6 py-6 space-y-5"
      >
        <div className="text-center space-y-1">
          <Camera className={`mx-auto ${acento}`} size={20} strokeWidth={1.4} />
          <h3 className={`text-[10px] uppercase tracking-[0.35em] ${acento} font-sans font-bold`}>
            {subtitulo}
          </h3>
          <p className={`text-3xl italic ${estilo?.textoPrincipal || (esOscuro ? "text-[#FAF8F5]" : "text-[#3F372C]")}`}>
            {titulo}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          {fotos.map((imgUrl: string, idx: number) => (
            <div
              key={idx}
              onClick={() => permitirZoom && setFotoModal(imgUrl)}
              className={`relative rounded-2xl overflow-hidden shadow-sm border ${borde} ${
                esOscuro ? "bg-[#181614]" : "bg-white"
              } group ${permitirZoom ? "cursor-pointer" : ""} ${idx === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}
            >
              <img 
                src={imgUrl} 
                alt={`Foto ${idx + 1}`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              {permitirZoom && (
                <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-black/45 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={13} />
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      <AnimatePresence>
        {fotoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFotoModal(null)}
            className="fixed inset-0 z-[120] bg-black/95 flex items-center justify-center p-4 cursor-pointer"
          >
            <button 
              onClick={() => setFotoModal(null)} 
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X size={22} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }} 
              animate={{ scale: 1 }} 
              exit={{ scale: 0.9 }} 
              src={fotoModal} 
              alt="Foto ampliada" 
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain border border-white/15" 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};