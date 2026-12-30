"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Music2, CheckCircle2, Ticket, ArrowRight, XCircle, Lock } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export const FormularioRSVP = ({ 
  idSupabase, 
  pasesTotales = 2, 
  nombreInvitado = "", 
  paseToken = null,
  nombreBloqueado = false,
  respuestaPrevia = null,
  esOscuro = false,
  estilo 
}: { 
  idSupabase: string, 
  pasesTotales?: number, 
  nombreInvitado?: string, 
  paseToken?: string | null,
  nombreBloqueado?: boolean,
  respuestaPrevia?: any,
  esOscuro?: boolean,
  estilo?: any 
}) => {
  const yaRespondioPrevio = Boolean(respuestaPrevia);
  const asistioPrevio = yaRespondioPrevio
    ? (Number(respuestaPrevia.adultos) || 0) + (Number(respuestaPrevia.ninos) || 0) > 0
    : true;

  const [asistira, setAsistira] = useState(asistioPrevio);
  const [adultos, setAdultos] = useState(Math.min(2, pasesTotales));
  const [ninos, setNinos] = useState(0);
  const [enviado, setEnviado] = useState(yaRespondioPrevio);
  const [paseId, setPaseId] = useState<string | null>(respuestaPrevia?.id ? String(respuestaPrevia.id) : null);
  const [loading, setLoading] = useState(false);

  const totalAsistentes = asistira ? adultos + ninos : 0;
  const cupoExcedido = asistira && totalAsistentes > pasesTotales;

  const acento = estilo?.acento || (esOscuro ? "text-[#D4AF37]" : "text-[#C5A880]");
  const borde = estilo?.bordeAcento || (esOscuro ? "border-[#D4AF37]/45" : "border-[#C5A880]/40");
  const tarjetaClase = estilo?.tarjeta || (esOscuro ? "bg-[#181614] text-white" : "bg-white text-[#2E2820]");
  const botonClase = estilo?.botonPrimario || (esOscuro ? "bg-[#D4AF37] text-black font-bold" : "bg-[#2E2820] text-white");

  const handleRSVP = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cupoExcedido || enviado) return;

    // Capturamos los datos del formulario ANTES de cualquier await
    const formData = new FormData(e.currentTarget);
    setLoading(true);

    // Si tiene token único, validar en BD que nadie haya confirmado segundos antes en otra pestaña/celular
    if (paseToken) {
      const { data: estadoPase } = await supabase
        .from('pases_enviados')
        .select('confirmado, confirmacion_id')
        .eq('id', paseToken)
        .single();

      if (estadoPase?.confirmado) {
        setPaseId(estadoPase.confirmacion_id ? String(estadoPase.confirmacion_id) : null);
        setEnviado(true);
        setLoading(false);
        toast.info("Este enlace de invitación ya había sido confirmado.");
        return;
      }
    }

    const nombreFinal = nombreBloqueado && nombreInvitado
      ? nombreInvitado
      : (formData.get('nombre')?.toString().trim() || "");
    const alergias = formData.get('alergias')?.toString().trim();
    const cancion = formData.get('cancion')?.toString().trim();
    const mensajeDeclinar = formData.get('mensajeDeclinar')?.toString().trim();

    const payload = asistira
      ? {
          nombre: nombreFinal,
          adultos,
          ninos,
          alergias: `Dieta/Alergias: ${alergias || 'Ninguna'} | Canción: ${cancion || 'N/A'}`,
          evento: idSupabase
        }
      : {
          nombre: nombreFinal,
          adultos: 0,
          ninos: 0,
          alergias: `NO ASISTIRÁ${mensajeDeclinar ? ` | Mensaje: ${mensajeDeclinar}` : ''}`,
          evento: idSupabase
        };

    const { data, error } = await supabase
      .from('confirmaciones')
      .insert([payload])
      .select('id')
      .single();

    if (!error && data) {
      // Marcar el pase único como usado en Supabase
      if (paseToken) {
        await supabase
          .from('pases_enviados')
          .update({
            confirmado: true,
            confirmacion_id: data.id
          })
          .eq('id', paseToken);
      }

      setPaseId(String(data.id));
      setEnviado(true);
      toast.success(asistira ? "¡Asistencia confirmada con éxito!" : "Gracias por avisarnos.");
    } else {
      console.error("Error al registrar en Supabase:", error);
      toast.error("Hubo un problema de conexión al registrar tu respuesta.");
    }
    setLoading(false);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="px-6 pt-6 pb-20"
    >
      <div className={`${tarjetaClase} rounded-3xl p-8 border-2 ${borde} shadow-xl space-y-6`}>
        
        <div className="text-center space-y-2">
          <span className={`text-[10px] uppercase tracking-[0.35em] ${acento} font-sans font-bold`}>R.S.V.P.</span>
          <h3 className={`text-3xl italic ${estilo?.textoPrincipal || (esOscuro ? "text-[#FAF8F5]" : "text-[#2E2820]")}`}>
            Confirmación de Asistencia
          </h3>
          
          <div className={`inline-block px-4 py-1.5 ${estilo?.badge || (esOscuro ? "bg-white/10 text-white" : "bg-black/5 text-[#7A623A]")} rounded-full border text-xs font-sans`}>
            <Users size={14} className={`inline mr-1.5 ${acento}`} />
            Hemos reservado <strong>{pasesTotales} {pasesTotales === 1 ? 'pase' : 'pases'}</strong> para ti
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!enviado ? (
            <form onSubmit={handleRSVP} className="space-y-5 pt-2">
              <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-black/5 dark:bg-white/5 border border-current/10">
                <button
                  type="button"
                  onClick={() => setAsistira(true)}
                  className={`py-2.5 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer ${
                    asistira ? `${botonClase} shadow-xs` : "opacity-60 hover:opacity-100"
                  }`}
                >
                  ✓ Sí, asistiré
                </button>
                <button
                  type="button"
                  onClick={() => setAsistira(false)}
                  className={`py-2.5 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer ${
                    !asistira ? "bg-rose-600 text-white shadow-xs" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  ✕ No podré asistir
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className={`text-[10px] uppercase tracking-[0.2em] font-sans font-bold ${acento}`}>
                    Invitado o Familia *
                  </label>
                  {nombreBloqueado && (
                    <span className={`text-[9px] font-sans flex items-center gap-1 opacity-70 ${acento}`}>
                      <Lock size={10} /> Pase nominal
                    </span>
                  )}
                </div>
                <input
                  required
                  readOnly={nombreBloqueado}
                  name="nombre"
                  defaultValue={nombreInvitado ? nombreInvitado.replace(/\+/g, ' ') : ""}
                  placeholder="Ej. Familia Rodríguez o Juan Pérez"
                  className={`w-full px-4 py-3 ${esOscuro ? "bg-white/5 text-white" : "bg-black/5 text-[#33302C]"} border ${borde} rounded-xl text-sm font-sans outline-none ${
                    nombreBloqueado ? "opacity-80 font-semibold cursor-not-allowed" : ""
                  }`}
                />
              </div>

              {asistira ? (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className={`text-[10px] uppercase tracking-[0.2em] font-sans font-bold ${acento}`}>
                        Adultos
                      </label>
                      <select
                        value={adultos}
                        onChange={(e) => setAdultos(parseInt(e.target.value))}
                        className={`w-full px-3 py-3 ${esOscuro ? "bg-[#141414] text-white" : "bg-white text-[#33302C]"} border ${borde} rounded-xl text-sm font-sans outline-none cursor-pointer`}
                      >
                        {[...Array(pasesTotales + 1)].map((_, i) => (
                          <option key={i} value={i} className={esOscuro ? "bg-[#141414] text-white" : ""}>
                            {i} {i === 1 ? 'Adulto' : 'Adultos'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className={`text-[10px] uppercase tracking-[0.2em] font-sans font-bold ${acento}`}>
                        Niños
                      </label>
                      <select
                        value={ninos}
                        onChange={(e) => setNinos(parseInt(e.target.value))}
                        className={`w-full px-3 py-3 ${esOscuro ? "bg-[#141414] text-white" : "bg-white text-[#33302C]"} border ${borde} rounded-xl text-sm font-sans outline-none cursor-pointer`}
                      >
                        {[...Array(pasesTotales + 1)].map((_, i) => (
                          <option key={i} value={i} className={esOscuro ? "bg-[#141414] text-white" : ""}>
                            {i} {i === 1 ? 'Niño' : 'Niños'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {cupoExcedido && (
                    <p className="text-xs text-red-500 font-sans font-semibold">
                      Seleccionaste {totalAsistentes} lugares y tu cupo es de {pasesTotales}.
                    </p>
                  )}

                  <div className="space-y-1">
                    <label className={`text-[10px] uppercase tracking-[0.2em] font-sans font-bold ${acento}`}>
                      Alergias o dieta especial
                    </label>
                    <input
                      name="alergias"
                      placeholder="Ej. Vegetariano, intolerancia a lácteos..."
                      className={`w-full px-4 py-3 ${esOscuro ? "bg-white/5 text-white" : "bg-black/5 text-[#33302C]"} border ${borde} rounded-xl text-sm font-sans outline-none`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className={`text-[10px] uppercase tracking-[0.2em] font-sans font-bold ${acento} flex items-center gap-1`}>
                      <Music2 size={12} className={acento} />
                      ¿Qué canción no puede faltar en la fiesta?
                    </label>
                    <input
                      name="cancion"
                      placeholder="Ej. Vivir mi vida - Marc Anthony"
                      className={`w-full px-4 py-3 ${esOscuro ? "bg-white/5 text-white" : "bg-black/5 text-[#33302C]"} border ${borde} rounded-xl text-sm font-sans outline-none`}
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-1">
                  <label className={`text-[10px] uppercase tracking-[0.2em] font-sans font-bold ${acento}`}>
                    Mensaje para los anfitriones (Opcional)
                  </label>
                  <textarea
                    name="mensajeDeclinar"
                    rows={2}
                    placeholder="Muchas felicidades en este día tan especial..."
                    className={`w-full px-4 py-3 ${esOscuro ? "bg-white/5 text-white" : "bg-black/5 text-[#33302C]"} border ${borde} rounded-xl text-sm font-sans outline-none`}
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading || cupoExcedido || (asistira && totalAsistentes === 0)}
                className={`w-full py-4 rounded-full font-sans text-xs uppercase tracking-[0.25em] font-bold transition-all shadow-md active:scale-95 cursor-pointer ${
                  cupoExcedido || (asistira && totalAsistentes === 0)
                    ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                    : botonClase
                }`}
              >
                {loading
                  ? "Guardando..."
                  : asistira
                    ? "Enviar Confirmación Oficial"
                    : "Enviar Respuesta"}
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center space-y-5">
              {asistira ? (
                <>
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border-2 border-emerald-200 shadow-sm">
                    <CheckCircle2 size={36} />
                  </div>
                  <div className="space-y-1">
                    <h4 className={`text-3xl italic ${estilo?.textoPrincipal || ""}`}>
                      {yaRespondioPrevio ? "¡Tu lugar ya está confirmado!" : "¡Lugar Confirmado!"}
                    </h4>
                    <p className={`text-xs ${estilo?.textoSecundario || ""} font-sans max-w-xs mx-auto leading-relaxed`}>
                      {yaRespondioPrevio
                        ? "Ya registramos la confirmación de este pase. Puedes descargar o consultar tu boleto oficial aquí:"
                        : "Hemos reservado tus lugares. Ya puedes consultar y guardar tu pase de acceso oficial para el evento."}
                    </p>
                  </div>

                  {paseId && (
                    <div className="pt-3">
                      <a
                        href={`/pase/${paseId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-2 w-full py-4 px-6 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-lg active:scale-95 ${botonClase}`}
                      >
                        <Ticket size={16} />
                        <span>Ver Mi Pase Digital</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="w-16 h-16 mx-auto rounded-full bg-rose-50 text-rose-500 flex items-center justify-center border-2 border-rose-200 shadow-sm">
                    <XCircle size={34} />
                  </div>
                  <div className="space-y-1">
                    <h4 className={`text-3xl italic ${estilo?.textoPrincipal || ""}`}>
                      {yaRespondioPrevio ? "Respuesta ya registrada" : "Gracias por avisarnos"}
                    </h4>
                    <p className={`text-xs ${estilo?.textoSecundario || ""} font-sans max-w-xs mx-auto leading-relaxed`}>
                      Sentimos mucho que no puedas asistir en esta ocasión. Si tus planes cambian, por favor contacta directamente a los anfitriones.
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};