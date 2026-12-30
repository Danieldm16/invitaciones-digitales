"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Music, Play, Pause, Disc3 } from 'lucide-react';

export const ReproductorMusica = ({ 
  audioRef, 
  playing, 
  toggleAudio, 
  musicaUrl, 
  esOscuro = false,
  mostrarBarra = true,
  tituloCancion = "Nuestra Canción",
  estilo 
}: { 
  audioRef: React.RefObject<HTMLAudioElement | null>, 
  playing: boolean, 
  toggleAudio: () => void, 
  musicaUrl?: string, 
  esOscuro?: boolean,
  mostrarBarra?: boolean,
  tituloCancion?: string,
  estilo?: any 
}) => {
  if (!musicaUrl) return null;

  const acento = estilo?.acento || (esOscuro ? "text-[#D4AF37]" : "text-[#59524C]");
  const botonFondo = estilo?.botonPrimario || (esOscuro ? "bg-[#D4AF37] text-black" : "bg-[#3B352E] text-white");

  return (
    <>
      <audio ref={audioRef} src={musicaUrl} loop preload="auto" />

      {/* Botón flotante superior derecho */}
      <button
        onClick={toggleAudio}
        aria-label={playing ? "Pausar música" : "Reproducir música"}
        className={`fixed top-5 right-5 z-40 w-11 h-11 rounded-full shadow-lg border flex items-center justify-center transition-all cursor-pointer backdrop-blur-md ${
          esOscuro ? "bg-[#181614]/85 border-white/20" : "bg-white/85 border-black/10"
        } ${acento}`}
      >
        {playing ? (
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}>
            <Disc3 size={20} strokeWidth={1.6} />
          </motion.div>
        ) : (
          <div className="relative">
            <Music size={17} strokeWidth={1.6} className="opacity-50" />
            <div className="absolute top-1/2 left-0 w-full h-[1.5px] bg-current -rotate-45" />
          </div>
        )}
      </button>

      {/* Barra Editorial de Reproducción */}
      {mostrarBarra && (
        <section className="px-6 py-3">
          <div
            onClick={toggleAudio}
            className={`${estilo?.tarjeta || "bg-white"} rounded-full px-5 py-3 shadow-sm border ${estilo?.bordeAcento || "border-black/10"} flex items-center justify-between gap-4 cursor-pointer hover:opacity-95 transition-all`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-9 h-9 rounded-full ${botonFondo} flex items-center justify-center shrink-0 shadow-xs`}>
                {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
              </div>
              <div className="min-w-0 text-left">
                <p className={`text-[9px] uppercase tracking-[0.25em] ${acento} font-sans font-bold`}>
                  {playing ? "Reproduciendo" : "Escuchar música"}
                </p>
                <p className="text-xs italic truncate opacity-85">
                  {tituloCancion}
                </p>
              </div>
            </div>

            {/* Ecualizador animado minimalista */}
            <div className={`flex items-end gap-0.5 h-4 pr-1 ${acento}`}>
              {[0.5, 1, 0.7, 0.9].map((h, idx) => (
                <motion.span
                  key={idx}
                  className="w-0.5 bg-current rounded-full"
                  animate={playing ? { height: ["25%", `${h * 100}%`, "35%"] } : { height: "30%" }}
                  transition={playing ? { repeat: Infinity, duration: 0.6 + idx * 0.15, ease: "easeInOut" } : {}}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};