"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const CuentaRegresiva = ({ 
  fechaISO, 
  esOscuro = false, 
  variante = "elegante",
  estilo 
}: { 
  fechaISO?: string, 
  esOscuro?: boolean, 
  variante?: "elegante" | "fiesta",
  estilo?: any
}) => {
  const [timeLeft, setTimeLeft] = useState({ dias: 0, horas: 0, min: 0, seg: 0 });

  useEffect(() => {
    if (!fechaISO) return;
    const fechaObjetivo = new Date(fechaISO).getTime();
    if (isNaN(fechaObjetivo)) return;

    const actualizar = () => {
      const ahora = new Date().getTime();
      const distancia = fechaObjetivo - ahora;

      if (distancia <= 0) {
        setTimeLeft({ dias: 0, horas: 0, min: 0, seg: 0 });
        return;
      }

      setTimeLeft({
        dias: Math.floor(distancia / (1000 * 60 * 60 * 24)),
        horas: Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        min: Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60)),
        seg: Math.floor((distancia % (1000 * 60)) / 1000),
      });
    };

    actualizar();
    const interval = setInterval(actualizar, 1000);
    return () => clearInterval(interval);
  }, [fechaISO]);

  if (!fechaISO) return null;

  const acentoClase = estilo?.acento || (esOscuro ? "text-[#D4AF37]" : "text-[#C5A880]");
  const bordeClase = estilo?.bordeAcento || (esOscuro ? "border-[#D4AF37]/30" : "border-[#EAE2D5]");
  const cajaFondo = esOscuro ? "bg-white/[0.04]" : "bg-white/95";
  const fuenteNumeros = estilo?.fuente === "font-modern" ? "font-modern font-bold" : "font-serif font-light";

  if (variante === "fiesta" || estilo?.silueta === "fiesta") {
    return (
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="px-6 py-4"
      >
        <div className={`${estilo?.tarjeta || "bg-[#140F24] text-white"} border ${bordeClase} rounded-3xl p-7 text-center space-y-4 shadow-lg`}>
          <p className={`text-[10px] uppercase font-modern font-bold ${acentoClase} tracking-[0.3em]`}>
            Cuenta Regresiva
          </p>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { val: timeLeft.dias, label: 'días' },
              { val: timeLeft.horas, label: 'hrs' },
              { val: timeLeft.min, label: 'min' },
              { val: timeLeft.seg, label: 'seg' },
            ].map((item, i) => (
              <div key={i} className={`${esOscuro ? "bg-white/5" : "bg-black/5"} py-3 rounded-2xl border ${bordeClase}`}>
                <span className="text-3xl font-modern font-extrabold block tracking-tight">
                  {item.val < 10 ? `0${item.val}` : item.val}
                </span>
                <span className={`text-[9px] ${acentoClase} uppercase font-bold tracking-wider`}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="px-6 py-6 text-center space-y-4"
    >
      <div className="space-y-1">
        <span className={`text-[9px] uppercase tracking-[0.35em] font-sans font-bold ${acentoClase}`}>
          La espera termina en
        </span>
        <h3 className={`text-3xl italic ${acentoClase}`}>Faltan</h3>
      </div>

      <div className="grid grid-cols-4 gap-2.5 text-center">
        {[
          { val: timeLeft.dias, label: 'días' },
          { val: timeLeft.horas, label: 'horas' },
          { val: timeLeft.min, label: 'min' },
          { val: timeLeft.seg, label: 'seg' },
        ].map((item, i) => (
          <div key={i} className={`${cajaFondo} ${bordeClase} py-3.5 rounded-2xl shadow-xs border`}>
            <span className={`text-3xl ${fuenteNumeros} ${estilo?.textoPrincipal || (esOscuro ? "text-[#FAF8F5]" : "text-[#3F372C]")} block`}>
              {item.val < 10 ? `0${item.val}` : item.val}
            </span>
            <span className={`text-[9px] ${acentoClase} uppercase tracking-widest block font-sans mt-0.5`}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
};