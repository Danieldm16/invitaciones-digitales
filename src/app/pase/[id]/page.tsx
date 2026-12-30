"use client";

import React, { useEffect, useState, Suspense } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { EVENTOS, ESTILOS } from '@/lib/eventos-config';
import { 
  Users, MapPin, Calendar, UtensilsCrossed 
} from 'lucide-react';

function PaseContent() {
  const params = useParams();
  const paseId = params.id as string;

  const [confirmacion, setConfirmacion] = useState<any>(null);
  const [evento, setEvento] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargarPase() {
      setLoading(true);
      
      const { data: confData, error } = await supabase
        .from('confirmaciones')
        .select('*')
        .eq('id', paseId)
        .single();

      if (confData && !error) {
        setConfirmacion(confData);

        const { data: evData } = await supabase
          .from('eventos')
          .select('*')
          .or(`id_supabase.eq.${confData.evento},slug.eq.${confData.evento}`)
          .limit(1)
          .single();

        if (evData) {
          setEvento(evData);
        } else {
          // @ts-ignore
          const localEv = Object.values(EVENTOS).find((e: any) => e.id_supabase === confData.evento);
          setEvento(localEv || null);
        }
      }
      setLoading(false);
    }

    if (paseId) cargarPase();
  }, [paseId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center font-serif italic text-sm text-[#7A7267]">
        Generando tu pase de acceso...
      </div>
    );
  }

  if (!confirmacion || !evento) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6 text-center font-sans">
        <div className="bg-white p-8 rounded-3xl border border-[#EAE4D9] shadow-sm max-w-sm space-y-3">
          <h2 className="text-xl font-bold text-slate-800">Pase no encontrado</h2>
          <p className="text-xs text-slate-500">Este enlace es inválido o la confirmación fue eliminada.</p>
        </div>
      </div>
    );
  }

  const estiloKey = evento.estilo_visual || evento.estiloVisual || "crema_lujo";
  // @ts-ignore
  const estiloActivo = ESTILOS[estiloKey] || evento.tema || ESTILOS.crema_lujo;
  const esOscuro = Boolean(estiloActivo.modoOscuro);
  const totalLugares = (Number(confirmacion.adultos) || 0) + (Number(confirmacion.ninos) || 0);
  
  const urlCheckIn = typeof window !== "undefined" 
    ? `${window.location.origin}/checkin/${confirmacion.id}` 
    : "";
  
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(urlCheckIn)}&color=${esOscuro ? "D4AF37" : "2E2820"}&bgcolor=${esOscuro ? "141414" : "FFFFFF"}`;

  return (
    <div className={`min-h-screen ${estiloActivo.fondo} ${estiloActivo.textoPrincipal} p-4 md:p-10 flex flex-col items-center justify-center ${estiloActivo.fuente} antialiased`}>
      
      <div className="w-full max-w-sm space-y-6">
        
        <div className="text-center space-y-1">
          <span className={`text-[9px] uppercase tracking-[0.4em] font-sans font-bold ${estiloActivo.acento}`}>
            Pase Oficial de Recepción
          </span>
          <h1 className="text-4xl font-script leading-tight">{evento.nombre}</h1>
          <p className="text-[11px] font-sans uppercase tracking-widest opacity-60">{evento.titulo}</p>
        </div>

        <div className={`relative rounded-3xl shadow-2xl border-2 overflow-hidden ${estiloActivo.tarjeta} ${estiloActivo.bordeAcento || estiloActivo.bordeDorado}`}>
          
          {/* Troquelado lateral */}
          <div className={`absolute top-[62%] -left-3.5 w-7 h-7 rounded-full border-r ${estiloActivo.fondo} ${estiloActivo.bordeAcento || estiloActivo.bordeDorado}`} />
          <div className={`absolute top-[62%] -right-3.5 w-7 h-7 rounded-full border-l ${estiloActivo.fondo} ${estiloActivo.bordeAcento || estiloActivo.bordeDorado}`} />

          <div className="p-7 space-y-6 text-center">
            {evento.foto_hero && (
              <div className={`w-20 h-20 mx-auto rounded-full p-1 border-2 ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} overflow-hidden shadow-md`}>
                <img src={evento.foto_hero} alt="Portada" className="w-full h-full object-cover rounded-full" />
              </div>
            )}

            <div className="space-y-1 border-b border-current/15 pb-4">
              <span className={`text-[9px] uppercase tracking-[0.25em] font-sans font-bold block ${estiloActivo.acento}`}>
                Invitado de Honor
              </span>
              <h2 className="text-2xl font-serif italic text-balance font-semibold">
                {confirmacion.nombre}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 py-2">
              <div className={`p-3.5 rounded-2xl border ${esOscuro ? "bg-white/[0.04]" : "bg-black/[0.02]"} ${estiloActivo.bordeAcento}`}>
                <Users size={18} className={`mx-auto mb-1 ${estiloActivo.acento}`} />
                <span className="text-[9px] uppercase tracking-wider font-sans opacity-60 block">Lugares</span>
                <span className="text-xl font-bold font-sans">
                  {totalLugares} {totalLugares === 1 ? 'Persona' : 'Personas'}
                </span>
                <span className="text-[9px] font-sans block opacity-50 mt-0.5">
                  {confirmacion.adultos || 0} Ad. {confirmacion.ninos > 0 ? `• ${confirmacion.ninos} Niñ.` : ''}
                </span>
              </div>

              <div className={`p-3.5 rounded-2xl border ${estiloActivo.badge}`}>
                <UtensilsCrossed size={18} className={`mx-auto mb-1 ${estiloActivo.acento}`} />
                <span className="text-[9px] uppercase tracking-wider font-sans font-bold block">
                  Mesa Asignada
                </span>
                <span className="text-xl font-black font-sans">
                  {confirmacion.mesa ? confirmacion.mesa : "POR ASIGNAR"}
                </span>
                <span className="text-[8px] font-sans block opacity-70 mt-0.5">
                  {confirmacion.mesa ? "Ubicación confirmada" : "Días previos al evento"}
                </span>
              </div>
            </div>

            <div className="space-y-1 text-xs font-sans opacity-80 pt-1">
              <p className="font-semibold flex items-center justify-center gap-1.5">
                <Calendar size={13} className={estiloActivo.acento} />
                {evento.fecha} {evento.hora ? `• ${evento.hora}` : ""}
              </p>
              {evento.lugar && (
                <p className="flex items-center justify-center gap-1.5 text-[11px] opacity-70">
                  <MapPin size={12} className={estiloActivo.acento} />
                  {evento.lugar}
                </p>
              )}
            </div>
          </div>

          <div className="relative border-b-2 border-dashed border-current/20 mx-5" />

          <div className="p-6 pt-5 text-center space-y-3">
            <div className={`inline-block p-3 rounded-2xl ${esOscuro ? "bg-[#141414]" : "bg-white"} shadow-inner border border-current/15`}>
              <img src={qrCodeUrl} alt="Código QR de Acceso" className="w-36 h-36 mx-auto" />
            </div>

            <div className="space-y-0.5">
              <span className={`text-[8px] uppercase tracking-[0.3em] font-mono block ${estiloActivo.acento}`}>
                FOLIO: #{String(confirmacion.id).padStart(4, '0').toUpperCase()}
              </span>
              <p className="text-[10px] font-sans opacity-60">
                Presenta este código en la entrada del salón
              </p>
            </div>
          </div>
        </div>

        <div className="text-center space-y-3 pt-2 font-sans">
          <button
            onClick={() => window.print()}
            className={`w-full py-4 rounded-2xl font-bold uppercase text-xs tracking-widest transition-all shadow-md active:scale-95 cursor-pointer ${estiloActivo.botonPrimario}`}
          >
            Guardar / Tomar Captura
          </button>

          <p className="text-[10px] opacity-50 italic">
            Tip: Puedes tomar una captura de pantalla a este boleto para tenerlo listo sin internet.
          </p>
        </div>

      </div>
    </div>
  );
}

export default function PasePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-sm font-serif italic text-[#7A7267]">Cargando...</div>}>
      <PaseContent />
    </Suspense>
  );
}