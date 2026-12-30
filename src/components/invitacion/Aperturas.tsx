"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Leaf } from 'lucide-react';

// =========================================================================
// 1. Cortinilla Puertas de Gala (Black Tie / Cinemática Oscura)
// =========================================================================
export const PuertasGala = ({ 
  alAbrir, 
  nombre,
  pasesTotales,
  estilo 
}: { 
  alAbrir: () => void, 
  nombre: string,
  pasesTotales?: number,
  estilo?: any 
}) => {
  const inicial = nombre.charAt(0).toUpperCase();
  const acentoBg = estilo?.acentoBg || "bg-[#D4AF37]";
  const acentoText = estilo?.acento || "text-[#C5A880]";
  const borde = estilo?.bordeDorado || "border-[#D4AF37]/50";

  return (
    <motion.div 
      key="puertas-gala-overlay"
      className="fixed inset-0 z-[100] flex overflow-hidden bg-transparent pointer-events-auto"
      exit={{ opacity: 0, transition: { duration: 0.9, delay: 0.5 } }}
    >
      {/* Filo de luz vertical al centro */}
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex justify-center pointer-events-none z-[105]"
      >
        <div className="w-[1.5px] h-full bg-gradient-to-b from-transparent via-[#C5A880]/60 to-transparent shadow-[0_0_25px_rgba(212,175,55,0.45)]" />
      </motion.div>

      {/* Hoja Izquierda */}
      <motion.div 
        initial={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
        className="relative w-1/2 h-full bg-[#0C0C0C] border-r border-[#C5A880]/20"
      />

      {/* Hoja Derecha */}
      <motion.div 
        initial={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
        className="relative w-1/2 h-full bg-[#0C0C0C] border-l border-[#C5A880]/20"
      />

      {/* Medallón Central */}
      <div className="absolute inset-0 flex items-center justify-center z-[110]">
        <motion.div exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.4 } }} className="relative">
          <motion.div 
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.45, 0.2] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -inset-10 bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none" 
          />
          <motion.button
            onClick={alAbrir}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-36 h-36 flex items-center justify-center cursor-pointer group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br from-[#1F1B16] via-[#14120E] to-[#0A0907] rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.85)] border-2 ${borde}`} />
            <div className="absolute inset-2 border border-white/15 rounded-full" />
            <div className="relative flex flex-col items-center">
              <span className="text-[#FAF8F5] font-script text-5xl leading-none">{inicial}</span>
              <div className="h-[1px] w-8 bg-[#C5A880]/40 my-1.5" />
              <span className={`text-[7px] font-sans font-bold tracking-[0.4em] uppercase ${acentoText}`}>Abrir</span>
            </div>
            <div className={`absolute -bottom-1 ${acentoBg} w-8 h-8 rounded-full flex items-center justify-center shadow-lg border border-black text-white`}>
              <Heart size={12} fill="currentColor" />
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Pie informativo */}
      <motion.div exit={{ opacity: 0 }} className="absolute bottom-12 inset-x-0 text-center z-[105] space-y-2 px-6">
        <p className={`${acentoText} font-serif italic text-base tracking-[0.25em] uppercase`}>
          {nombre}
        </p>
        {pasesTotales && (
          <p className="text-white/50 text-[10px] font-sans uppercase tracking-[0.3em]">
            Pase Reservado • {pasesTotales} {pasesTotales === 1 ? 'Lugar' : 'Lugares'}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

// =========================================================================
// 2. Sobre Artesanal con Solapa y Sello de Cera
// =========================================================================
export const SobreModal = ({ 
  alAbrir, 
  nombre, 
  fecha, 
  nombreInvitado, 
  pasesTotales,
  estilo 
}: { 
  alAbrir: () => void, 
  nombre: string, 
  fecha: string, 
  nombreInvitado?: string, 
  pasesTotales?: number,
  estilo?: any 
}) => {
  const acentoBg = estilo?.acentoBg || "bg-[#B89764]";

  return (
    <motion.div
      key="sobre-modal"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -70, scale: 0.95 }}
      transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-50 bg-[#141210] flex flex-col items-center justify-center p-6 text-center select-none"
    >
      <div className="absolute w-80 h-80 bg-[#C5A880]/15 rounded-full blur-3xl pointer-events-none" />

      <div 
        onClick={alAbrir}
        className="relative w-full max-w-sm aspect-[4/3] bg-[#EAE0CC] rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.55)] border border-[#D4C3A3] p-8 flex flex-col items-center justify-between overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform active:scale-[0.98]"
      >
        {/* Solapa Triangular Superior */}
        <div 
          className="absolute inset-x-0 top-0 h-28 bg-[#DFD1B5] border-b border-[#C8B388] pointer-events-none shadow-xs"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} 
        />

        <div className="relative z-10 text-[9px] uppercase tracking-[0.35em] text-[#6B5D47] font-sans font-semibold">
          {nombreInvitado ? `Para: ${nombreInvitado.replace('+', ' ')}` : "Invitación Exclusiva"}
        </div>

        <div className="relative z-10 my-auto space-y-1.5 pointer-events-none">
          <h1 className="text-5xl font-script text-[#2E2820] leading-none">{nombre}</h1>
          <div className="w-10 h-[1px] bg-[#B89B5E] mx-auto" />
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#6B5D47] font-sans">{fecha}</p>
          {pasesTotales && (
            <div className="inline-block px-3 py-1 bg-[#D8C49D]/45 rounded-full border border-[#B89B5E]/30 text-[9px] uppercase tracking-widest text-[#5E4F39] font-sans font-semibold mt-1">
              Boleto Digital • {pasesTotales} {pasesTotales === 1 ? 'Pase' : 'Pases'}
            </div>
          )}
        </div>

        {/* Sello de Cera */}
        <div className={`relative z-20 w-16 h-16 rounded-full ${acentoBg} text-white shadow-xl border-2 border-white/80 flex flex-col items-center justify-center`}>
          <Sparkles size={16} strokeWidth={1.6} />
          <span className="text-[7px] tracking-[0.2em] font-sans font-bold uppercase mt-0.5">Abrir</span>
        </div>
      </div>

      <p onClick={alAbrir} className="text-white/65 text-xs font-serif italic mt-6 tracking-widest cursor-pointer animate-pulse">
        Toca el sobre para abrir
      </p>
    </motion.div>
  );
};

// =========================================================================
// 3. Sobre Botánico & Viñedo (Jardín & Olivo)
// =========================================================================
export const SobreBotanico = ({ 
  alAbrir, 
  nombre, 
  fecha, 
  nombreInvitado, 
  pasesTotales 
}: { 
  alAbrir: () => void, 
  nombre: string, 
  fecha: string, 
  nombreInvitado?: string, 
  pasesTotales?: number 
}) => {
  return (
    <motion.div
      key="sobre-botanico"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -70, scale: 0.95 }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-50 bg-[#161D15] flex flex-col items-center justify-center p-6 text-center select-none"
    >
      <div className="absolute w-96 h-96 bg-[#4A5D44]/25 rounded-full blur-3xl pointer-events-none" />

      <div 
        onClick={alAbrir}
        className="relative w-full max-w-sm aspect-[4/3] bg-[#E8EFE5] rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-[#C8D6C4] p-8 flex flex-col items-center justify-between overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform active:scale-[0.98]"
      >
        <div 
          className="absolute inset-x-0 top-0 h-32 bg-[#D1DEC9] border-b border-[#B8C9B0] pointer-events-none shadow-sm"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} 
        />

        <div className="relative z-10 flex items-center gap-1.5 text-[9px] uppercase tracking-[0.3em] text-[#4A5D44] font-sans font-bold">
          <Leaf size={12} />
          <span>{nombreInvitado ? `Para: ${nombreInvitado.replace('+', ' ')}` : "Hacienda & Jardín"}</span>
          <Leaf size={12} />
        </div>

        <div className="relative z-10 my-auto space-y-1.5 pointer-events-none">
          <h1 className="text-5xl font-script text-[#243021] leading-none">{nombre}</h1>
          <div className="w-12 h-[1px] bg-[#8FA388] mx-auto my-1" />
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#556750] font-sans font-medium">{fecha}</p>
          
          {pasesTotales && (
            <div className="inline-block px-3 py-1 bg-[#D1DEC9]/60 rounded-full border border-[#B4C5AB] text-[9px] uppercase tracking-widest text-[#374533] font-sans font-semibold mt-1">
              {pasesTotales} {pasesTotales === 1 ? 'Pase de Entrada' : 'Pases de Entrada'}
            </div>
          )}
        </div>

        <div className="relative z-20 w-16 h-16 rounded-full bg-gradient-to-br from-[#53684D] via-[#43543E] to-[#2B3827] shadow-[0_8px_20px_rgba(43,56,39,0.5)] border-2 border-[#D9E5D4] flex flex-col items-center justify-center text-white">
          <Leaf size={17} strokeWidth={1.6} />
          <span className="text-[7px] tracking-[0.2em] font-sans font-bold uppercase mt-0.5 opacity-90">Abrir</span>
        </div>
      </div>

      <p onClick={alAbrir} className="text-[#A2B59D] text-xs font-serif italic mt-6 tracking-widest cursor-pointer animate-pulse">
        Toca el sello para abrir la invitación
      </p>
    </motion.div>
  );
};