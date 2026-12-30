"use client";

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  CalendarPlus, MessageCircle, MapPin, Clock, Gift, 
  Sparkles, Crown, Heart, Leaf, PartyPopper, ExternalLink, 
  Building2, CreditCard, Users 
} from 'lucide-react';

import { EVENTOS, ESTILOS } from '@/lib/eventos-config';
import { supabase } from '@/lib/supabase';

import { PuertasGala, SobreModal, SobreBotanico } from '@/components/invitacion/Aperturas';
import { CuentaRegresiva } from '@/components/invitacion/CuentaRegresiva';
import { ReproductorMusica } from '@/components/invitacion/ReproductorMusica';
import { GaleriaLookbook } from '@/components/invitacion/GaleriaLookbook';
import { ItinerarioSeccion, DressCodeSeccion } from '@/components/invitacion/DetallesEvento';
import { FormularioRSVP } from '@/components/invitacion/FormularioRSVP';

const CONFIG_CATEGORIAS: Record<string, {
  tituloCelebracion: string;
  subtituloHeader: string;
  textoDefaultFrase: string;
  labelMusica: string;
  labelGaleria: string;
  textoRegalos: string;
}> = {
  boda: {
    tituloCelebracion: "¡Nos Casamos!",
    subtituloHeader: "Nuestra Boda",
    textoDefaultFrase: "Con nuestro amor, la presencia de Dios entre nosotros y la bendición de nuestros padres.",
    labelMusica: "Nuestra Canción",
    labelGaleria: "Nuestra Galería",
    textoRegalos: "Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, aquí te dejamos nuestras opciones:",
  },
  xv: {
    tituloCelebracion: "Mis XV Años",
    subtituloHeader: "Mis XV Años",
    textoDefaultFrase: "Hay momentos en la vida que son inolvidables, y compartirlos con quienes más quiero los hace eternos.",
    labelMusica: "Mi Canción Especial",
    labelGaleria: "Mi Galería",
    textoRegalos: "Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, aquí te dejo algunas opciones:",
  },
  bautizo: {
    tituloCelebracion: "Mi Bautizo",
    subtituloHeader: "Mi Bautizo",
    textoDefaultFrase: "Hoy recibo la bendición de Dios y el amor de toda mi familia.",
    labelMusica: "Melodía del Evento",
    labelGaleria: "Mis Recuerdos",
    textoRegalos: "Tu compañía y tus bendiciones son el mejor regalo. Si deseas obsequiar un detalle, aquí te dejamos algunas opciones:",
  },
  cumple: {
    tituloCelebracion: "¡Festejemos Juntos!",
    subtituloHeader: "Mi Cumpleaños",
    textoDefaultFrase: "Acompáñame a cantar, bailar y festejar la vida.",
    labelMusica: "Música de la Fiesta",
    labelGaleria: "Galería de Momentos",
    textoRegalos: "Tu compañía es el mejor regalo. Si deseas traer un detalle, aquí te dejo algunas opciones:",
  },
};

function generarEnlaceGoogleCalendar(data: any, subtitulo: string) {
  let datesParam = "";
  if (data.fechaISO) {
    const start = new Date(data.fechaISO);
    if (!isNaN(start.getTime())) {
      const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
      const formatGCal = (d: Date) =>
        d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      datesParam = `&dates=${formatGCal(start)}/${formatGCal(end)}`;
    }
  }

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${data.titulo || subtitulo} - ${data.nombre}`
  )}${datesParam}&details=${encodeURIComponent(data.frase || "")}&location=${encodeURIComponent(
    `${data.lugar || ""}${data.direccion ? `, ${data.direccion}` : ""}`
  )}`;
}

function EmblemaVectorial({ cat, estilo }: { cat: string; estilo: any }) {
  if (estilo?.id === "verde_olivo") return <Leaf size={18} strokeWidth={1.5} />;
  if (cat === "xv") return <Crown size={18} strokeWidth={1.5} />;
  if (cat === "cumple") return <PartyPopper size={18} strokeWidth={1.5} />;
  if (cat === "bautizo") return <Sparkles size={18} strokeWidth={1.5} />;
  return <Heart size={18} strokeWidth={1.5} fill="currentColor" />;
}

const HeroSilueta = ({ data, estiloActivo, configCat }: { data: any, estiloActivo: any, configCat: any }) => {
  const silueta = estiloActivo.silueta || "editorial";

  if (silueta === "cinematic") {
    return (
      <header className="relative h-[74vh] min-h-[480px] flex flex-col justify-end text-center overflow-hidden">
        {data.foto_hero && (
          <img src={data.foto_hero} alt={data.nombre} className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/25" />
        <div className="relative z-10 px-6 pb-12 space-y-3">
          <span className={`inline-block text-[10px] uppercase tracking-[0.4em] font-sans font-bold ${estiloActivo.acento}`}>
            {data.titulo || configCat.subtituloHeader}
          </span>
          <h1 className="text-6xl md:text-7xl font-script text-white drop-shadow-lg leading-none">
            {data.nombre}
          </h1>
          <div className={`w-16 h-[1px] mx-auto ${estiloActivo.acentoBg} opacity-80`} />
          <p className="text-xs uppercase tracking-[0.28em] text-white/85 font-sans">
            {data.fecha} {data.hora ? `• ${data.hora}` : ""}
          </p>
        </div>
      </header>
    );
  }

  if (silueta === "fiesta") {
    return (
      <header className={`relative pt-8 px-6 pb-6 ${estiloActivo.headerGradiente || ""}`}>
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-current/15 aspect-[4/5]">
          {data.foto_hero && (
            <img src={data.foto_hero} alt={data.nombre} className="w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6 text-left">
            <span className={`inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-modern font-bold uppercase tracking-widest mb-3 ${estiloActivo.badge}`}>
              <PartyPopper size={12} /> {data.titulo || configCat.subtituloHeader}
            </span>
            <h1 className="text-5xl font-modern font-extrabold tracking-tight text-white leading-none">
              {data.nombre}
            </h1>
            <p className="text-xs font-modern font-semibold text-white/80 tracking-wider uppercase mt-2">
              {data.fecha} {data.hora ? `• ${data.hora}` : ""}
            </p>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`relative pt-10 px-6 pb-6 flex flex-col items-center ${estiloActivo.headerGradiente || ""}`}>
      {data.foto_hero && (
        <div className={`w-[82%] aspect-[3/4] rounded-t-full rounded-b-xl p-1.5 border ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} shadow-xl bg-white/40`}>
          <div className="w-full h-full rounded-t-full rounded-b-lg overflow-hidden">
            <img src={data.foto_hero} alt={data.nombre} className="w-full h-full object-cover" />
          </div>
        </div>
      )}

      <div className={`w-full ${data.foto_hero ? "-mt-8" : "mt-2"} py-6 px-6 ${estiloActivo.tarjeta} rounded-2xl shadow-lg border ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} text-center relative z-10 space-y-1.5`}>
        <p className={`text-[9px] uppercase tracking-[0.4em] ${estiloActivo.acento} font-sans font-bold`}>
          {data.titulo || configCat.subtituloHeader}
        </p>
        <h1 className="text-5xl md:text-6xl font-script leading-tight">{data.nombre}</h1>
        <p className={`text-[11px] uppercase tracking-[0.25em] font-sans ${estiloActivo.textoSecundario}`}>
          {data.fecha}
        </p>
      </div>
    </header>
  );
};

const SeccionPrincipalYDetalles = ({
  data,
  estiloActivo,
  configCat,
  cat,
  enlaceGoogleCalendar,
  mostrarCalendar = true
}: {
  data: any,
  estiloActivo: any,
  configCat: any,
  cat: string,
  enlaceGoogleCalendar?: string,
  mostrarCalendar?: boolean
}) => {
  const esFiesta = estiloActivo.silueta === "fiesta";

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="px-6 py-4 space-y-5"
    >
      <div className={`relative ${estiloActivo.tarjeta} rounded-3xl p-7 ${esFiesta ? "pt-8" : "pt-11"} shadow-md border ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} text-center space-y-5`}>
        {!esFiesta && (
          <div className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full ${estiloActivo.acentoBg} text-white shadow-md border-2 border-white flex items-center justify-center`}>
            <EmblemaVectorial cat={cat} estilo={estiloActivo} />
          </div>
        )}

        <div className="space-y-2">
          <h2 className={`${esFiesta ? "text-3xl font-modern font-extrabold" : "text-4xl italic font-serif"}`}>
            {configCat.tituloCelebracion}
          </h2>
          <p className={`text-xs leading-relaxed font-sans px-1 ${estiloActivo.textoSecundario}`}>
            “{data.frase || configCat.textoDefaultFrase}”
          </p>
        </div>

        {data.padres && (
          <div className="pt-2 pb-1 border-t border-current/10">
            <p className={`text-[10px] uppercase tracking-[0.2em] font-sans font-bold ${estiloActivo.acento} mb-1 flex items-center justify-center gap-1`}>
              <Users size={11} /> Personas Especiales
            </p>
            <p className={`text-xs italic ${estiloActivo.textoSecundario}`}>{data.padres}</p>
          </div>
        )}

        <div className="py-5 border-y border-current/15 space-y-2.5">
          <p className={`${esFiesta ? "text-xl font-modern font-bold" : "text-2xl font-serif font-light"}`}>
            {data.fecha}
          </p>

          {data.hora && (
            <p className={`text-xs uppercase tracking-[0.2em] font-sans font-bold flex items-center justify-center gap-1.5 ${estiloActivo.acento}`}>
              <Clock size={13} /> {data.hora}
            </p>
          )}

          {(data.lugar || data.direccion) && (
            <div className="pt-1 space-y-0.5">
              {data.lugar && <p className="font-bold text-sm font-sans">{data.lugar}</p>}
              {data.direccion && (
                <p className={`text-[11px] font-sans ${estiloActivo.textoSecundario}`}>{data.direccion}</p>
              )}
            </div>
          )}

          {data.mapa && (
            <div className="pt-2">
              <a
                href={data.mapa}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full border text-[10px] font-sans font-bold uppercase tracking-[0.2em] transition-all ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} ${estiloActivo.acento} hover:opacity-80`}
              >
                <MapPin size={12} /> Ver Ubicación en Maps <ExternalLink size={11} />
              </a>
            </div>
          )}
        </div>

        {mostrarCalendar && enlaceGoogleCalendar && (
          <a
            href={enlaceGoogleCalendar}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full border text-xs font-sans font-semibold tracking-wider transition-all shadow-xs ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} ${estiloActivo.acento} hover:opacity-80`}
          >
            <CalendarPlus size={15} /> Agendar en Google Calendar
          </a>
        )}
      </div>
    </motion.section>
  );
};

const SeccionRegalosYOpcionales = ({ data, estiloActivo, configCat }: { data: any, estiloActivo: any, configCat: any }) => {
  const tieneRegalos = Boolean(data.mesa_regalos || data.datos_bancarios);
  const tieneHospedaje = Boolean(data.hospedaje);

  if (!tieneRegalos && !tieneHospedaje) return null;

  return (
    <div className="space-y-4">
      {tieneRegalos && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="px-6 py-2"
        >
          <div className={`${estiloActivo.tarjeta} rounded-3xl p-7 shadow-md border ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} text-center space-y-4`}>
            <Gift className={`mx-auto ${estiloActivo.acento}`} size={24} strokeWidth={1.4} />
            <h4 className={`text-2xl italic ${estiloActivo.acento}`}>Mesa de Regalos</h4>
            <p className={`text-xs leading-relaxed font-sans ${estiloActivo.textoSecundario}`}>
              {configCat.textoRegalos}
            </p>

            {data.mesa_regalos && (
              <a
                href={data.mesa_regalos}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-7 py-3 border text-xs uppercase tracking-[0.2em] rounded-full transition-all font-sans font-semibold ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} ${estiloActivo.acento} hover:opacity-80`}
              >
                <span>Ver Mesa de Regalos</span>
                <ExternalLink size={12} />
              </a>
            )}

            {data.datos_bancarios && (
              <div className="mt-3 p-4 rounded-2xl bg-black/[0.03] dark:bg-white/5 border border-current/10 text-xs font-sans space-y-1">
                <p className={`font-bold uppercase tracking-wider text-[10px] flex items-center justify-center gap-1.5 ${estiloActivo.acento}`}>
                  <CreditCard size={13} /> Lluvia de Sobres / Transferencia
                </p>
                <p className="font-mono text-xs select-all">{data.datos_bancarios}</p>
              </div>
            )}
          </div>
        </motion.section>
      )}

      {tieneHospedaje && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="px-6 py-2"
        >
          <div className={`${estiloActivo.tarjeta} rounded-3xl p-6 shadow-md border ${estiloActivo.bordeAcento || estiloActivo.bordeDorado} text-center space-y-2`}>
            <Building2 className={`mx-auto ${estiloActivo.acento}`} size={20} strokeWidth={1.4} />
            <h4 className={`text-xl italic ${estiloActivo.acento}`}>Sugerencia de Hospedaje</h4>
            <p className={`text-xs font-sans ${estiloActivo.textoSecundario}`}>{data.hospedaje}</p>
          </div>
        </motion.section>
      )}
    </div>
  );
};

const LayoutBasico = ({ data, estiloActivo }: { data: any, estiloActivo: any }) => {
  const cat = (data.categoria || data.tipo || "boda").toLowerCase();
  const configCat = CONFIG_CATEGORIAS[cat] || CONFIG_CATEGORIAS.boda;
  const mensajeWhatsApp = encodeURIComponent(`¡Hola! Confirmo con mucho gusto mi asistencia para ${data.nombre}`);

  return (
    <div className={`min-h-screen ${estiloActivo.fondo} ${estiloActivo.textoPrincipal} flex justify-center py-0 md:py-8 px-0 md:px-4 ${estiloActivo.fuente} antialiased`}>
      <main className={`w-full max-w-md ${estiloActivo.tarjeta} min-h-screen shadow-2xl relative border-x overflow-hidden pb-16`}>
        <HeroSilueta data={data} estiloActivo={estiloActivo} configCat={configCat} />
        <SeccionPrincipalYDetalles data={data} estiloActivo={estiloActivo} configCat={configCat} cat={cat} mostrarCalendar={false} />
        <div className="px-6 pt-2 text-center">
          <a
            href={`https://wa.me/${data.wa_confirmar}?text=${mensajeWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white py-4 rounded-[2rem] font-sans font-bold text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all"
          >
            <MessageCircle size={18} />
            <span>Confirmar Asistencia</span>
          </a>
        </div>
      </main>
    </div>
  );
};

const LayoutModerado = ({ data, estiloActivo }: { data: any, estiloActivo: any }) => {
  const [sobreAbierto, setSobreAbierto] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const cat = (data.categoria || data.tipo || "boda").toLowerCase();
  const configCat = CONFIG_CATEGORIAS[cat] || CONFIG_CATEGORIAS.boda;
  const esOscuro = Boolean(estiloActivo.modoOscuro);

  const abrirSobre = () => {
    setSobreAbierto(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const mensajeWhatsApp = encodeURIComponent(
    `¡Hola! Confirmo con mucho gusto mi asistencia para ${data.nombre}`
  );

  return (
    <div className={`min-h-screen ${estiloActivo.fondo} ${estiloActivo.textoPrincipal} flex justify-center py-0 md:py-8 px-0 md:px-4 ${estiloActivo.fuente} antialiased relative`}>
      <ReproductorMusica audioRef={audioRef} playing={playing} toggleAudio={toggleAudio} musicaUrl={data.musica_url} tituloCancion={configCat.labelMusica} mostrarBarra={false} esOscuro={esOscuro} estilo={estiloActivo} />

      <AnimatePresence mode="wait">
        {!sobreAbierto && (
          estiloActivo.id === "verde_olivo" ? (
            <SobreBotanico alAbrir={abrirSobre} nombre={data.nombre} fecha={data.fecha} />
          ) : (
            <SobreModal alAbrir={abrirSobre} nombre={data.nombre} fecha={data.fecha} estilo={estiloActivo} />
          )
        )}
      </AnimatePresence>

      <main className={`w-full max-w-md ${estiloActivo.tarjeta} min-h-screen shadow-2xl relative border-x overflow-hidden pb-12`}>
        <HeroSilueta data={data} estiloActivo={estiloActivo} configCat={configCat} />
        <ReproductorMusica audioRef={audioRef} playing={playing} toggleAudio={toggleAudio} musicaUrl={data.musica_url} tituloCancion={configCat.labelMusica} mostrarBarra={true} esOscuro={esOscuro} estilo={estiloActivo} />
        <SeccionPrincipalYDetalles data={data} estiloActivo={estiloActivo} configCat={configCat} cat={cat} mostrarCalendar={false} />
        <CuentaRegresiva fechaISO={data.fechaISO} esOscuro={esOscuro} estilo={estiloActivo} />
        <GaleriaLookbook fotos={data.galeria} titulo={configCat.labelGaleria} esOscuro={esOscuro} estilo={estiloActivo} permitirZoom={false} />
        <ItinerarioSeccion itinerario={data.itinerario} lugarGeneral={data.lugar} mapaGeneral={data.mapa} esOscuro={esOscuro} estilo={estiloActivo} />
        <DressCodeSeccion dressCode={data.dressCode} notaDressCode={data.nota_dress_code} categoria={cat} esOscuro={esOscuro} estilo={estiloActivo} conPaleta={false} />
        <SeccionRegalosYOpcionales data={data} estiloActivo={estiloActivo} configCat={configCat} />

        <section className="px-6 pt-6 pb-10">
          <a
            href={`https://wa.me/${data.wa_confirmar}?text=${mensajeWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white py-4.5 rounded-[2rem] font-sans font-bold text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all cursor-pointer"
          >
            <MessageCircle size={18} />
            <span>Confirmar Asistencia por WhatsApp</span>
          </a>
        </section>
      </main>
    </div>
  );
};

const LayoutAvanzado = ({ 
  data, 
  pasesTotales, 
  nombreInvitado,
  paseToken,
  nombreBloqueado,
  respuestaPrevia,
  estiloActivo
}: { 
  data: any, 
  pasesTotales: number, 
  nombreInvitado: string,
  paseToken?: string | null,
  nombreBloqueado?: boolean,
  respuestaPrevia?: any,
  estiloActivo: any
}) => {
  const [aperturaCompletada, setAperturaCompletada] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const cat = (data.categoria || data.tipo || "boda").toLowerCase();
  const configCat = CONFIG_CATEGORIAS[cat] || CONFIG_CATEGORIAS.boda;
  const esOscuro = Boolean(estiloActivo.modoOscuro);

  const abrirInvitacion = () => {
    setAperturaCompletada(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
      }
    }, 600);
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const enlaceGoogleCalendar = generarEnlaceGoogleCalendar(data, configCat.subtituloHeader);

  return (
    <div className={`min-h-screen ${estiloActivo.fondo} ${estiloActivo.textoPrincipal} flex justify-center py-0 md:py-8 px-0 md:px-4 ${estiloActivo.fuente} antialiased relative`}>
      <ReproductorMusica audioRef={audioRef} playing={playing} toggleAudio={toggleAudio} musicaUrl={data.musica_url} tituloCancion={configCat.labelMusica} esOscuro={esOscuro} estilo={estiloActivo} mostrarBarra={false} />

      <AnimatePresence mode="wait">
        {!aperturaCompletada && (
          estiloActivo.id === "verde_olivo" ? (
            <SobreBotanico 
              alAbrir={abrirInvitacion} 
              nombre={data.nombre} 
              fecha={data.fecha} 
              nombreInvitado={nombreInvitado} 
              pasesTotales={pasesTotales} 
            />
          ) : esOscuro ? (
            <PuertasGala 
              alAbrir={abrirInvitacion} 
              nombre={data.nombre} 
              pasesTotales={pasesTotales}
              estilo={estiloActivo} 
            />
          ) : (
            <SobreModal 
              alAbrir={abrirInvitacion} 
              nombre={data.nombre} 
              fecha={data.fecha} 
              nombreInvitado={nombreInvitado} 
              pasesTotales={pasesTotales} 
              estilo={estiloActivo} 
            />
          )
        )}
      </AnimatePresence>

      <main className={`w-full max-w-md ${estiloActivo.tarjeta} min-h-screen shadow-2xl relative border-x overflow-hidden`}>
        <HeroSilueta data={data} estiloActivo={estiloActivo} configCat={configCat} />
        <ReproductorMusica audioRef={audioRef} playing={playing} toggleAudio={toggleAudio} musicaUrl={data.musica_url} tituloCancion={configCat.labelMusica} esOscuro={esOscuro} estilo={estiloActivo} mostrarBarra={true} />

        <SeccionPrincipalYDetalles
          data={data}
          estiloActivo={estiloActivo}
          configCat={configCat}
          cat={cat}
          enlaceGoogleCalendar={enlaceGoogleCalendar}
          mostrarCalendar={true}
        />

        <CuentaRegresiva fechaISO={data.fechaISO} esOscuro={esOscuro} estilo={estiloActivo} />
        <GaleriaLookbook fotos={data.galeria} titulo={configCat.labelGaleria} esOscuro={esOscuro} estilo={estiloActivo} permitirZoom={true} />
        <ItinerarioSeccion itinerario={data.itinerario} lugarGeneral={data.lugar} mapaGeneral={data.mapa} esOscuro={esOscuro} estilo={estiloActivo} />
        <DressCodeSeccion dressCode={data.dressCode} notaDressCode={data.nota_dress_code} categoria={cat} esOscuro={esOscuro} estilo={estiloActivo} conPaleta={true} />
        <SeccionRegalosYOpcionales data={data} estiloActivo={estiloActivo} configCat={configCat} />

        <FormularioRSVP
          idSupabase={data.id_supabase}
          pasesTotales={pasesTotales}
          nombreInvitado={nombreInvitado}
          paseToken={paseToken}
          nombreBloqueado={nombreBloqueado}
          respuestaPrevia={respuestaPrevia}
          esOscuro={esOscuro}
          estilo={estiloActivo}
        />
      </main>
    </div>
  );
};

function InvitacionContenido({ modelo, slug }: { modelo: string; slug: string }) {
  const searchParams = useSearchParams();
  const token = searchParams.get('t');
  const pasesUrl = parseInt(searchParams.get('p') || '2');
  const invitadoUrl = searchParams.get('invitado') || '';
  const estiloParam = searchParams.get('estilo');

  const [eventoData, setEventoData] = useState<any>(null);
  const [paseTokenData, setPaseTokenData] = useState<any>(null);
  const [respuestaPrevia, setRespuestaPrevia] = useState<any>(null);
  const [tokenInvalido, setTokenInvalido] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function obtenerEventoYPase() {
      setCargando(true);
      setTokenInvalido(false);

      // 1. Cargar evento
      let evEncontrado: any = null;
      const { data: dbData } = await supabase
        .from('eventos')
        .select('*')
        .eq('slug', slug)
        .eq('activo', true)
        .single();

      if (dbData) {
        evEncontrado = {
          ...dbData,
          fechaISO: dbData.fecha_iso,
          wa_confirmar: dbData.wa_confirmar,
          foto_hero: dbData.foto_hero,
          mesa_regalos: dbData.mesa_regalos,
          musica_url: dbData.musica_url,
          dressCode: dbData.dress_code,
          nota_dress_code: dbData.nota_dress_code,
          itinerario: dbData.itinerario || [],
          galeria: dbData.galeria || []
        };
      } else {
        // @ts-ignore
        evEncontrado = EVENTOS[slug] || null;
      }

      setEventoData(evEncontrado);

      // 2. Si viene con token único (?t=UUID), cargar datos reales y validar uso previo
      if (token && evEncontrado) {
        const { data: paseDb, error: paseErr } = await supabase
          .from('pases_enviados')
          .select('*')
          .eq('id', token)
          .single();

        const idEventoEsperado = evEncontrado.id_supabase || evEncontrado.slug || slug;
        if (paseErr || !paseDb || paseDb.evento !== idEventoEsperado) {
          setTokenInvalido(true);
        } else {
          setPaseTokenData(paseDb);
          if (paseDb.confirmado && paseDb.confirmacion_id) {
            const { data: confPrevia } = await supabase
              .from('confirmaciones')
              .select('*')
              .eq('id', paseDb.confirmacion_id)
              .single();
            if (confPrevia) setRespuestaPrevia(confPrevia);
          }
        }
      }

      setCargando(false);
    }

    if (slug) obtenerEventoYPase();
  }, [slug, token]);

  if (cargando) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center font-serif italic text-sm text-[#73634B]">
        Cargando invitación...
      </div>
    );
  }

  if (!eventoData) {
    return (
      <div className="p-20 text-center font-bold text-red-500 bg-black min-h-screen flex items-center justify-center font-sans">
        Error: Invitación no encontrada o inactiva.
      </div>
    );
  }

  if (tokenInvalido) {
    return (
      <div className="p-10 text-center bg-[#FAF9F6] text-[#2E2820] min-h-screen flex flex-col items-center justify-center font-sans space-y-2">
        <h2 className="text-2xl font-serif italic">Enlace de pase inválido</h2>
        <p className="text-xs text-[#7A7267] max-w-sm">
          Este enlace personalizado no existe o fue revocado por los anfitriones.
        </p>
      </div>
    );
  }

  const estiloClave = estiloParam || eventoData.estilo_visual || eventoData.estiloVisual || "crema_lujo";
  // @ts-ignore
  const estiloActivo = ESTILOS[estiloClave] || ESTILOS.crema_lujo;

  const pasesFinales = paseTokenData ? Number(paseTokenData.pases_asignados) : pasesUrl;
  const invitadoFinal = paseTokenData ? paseTokenData.nombre_invitado : invitadoUrl;
  const nombreBloqueado = Boolean(paseTokenData);

  return (
    <>
      {modelo === 'basica' && <LayoutBasico data={eventoData} estiloActivo={estiloActivo} />}
      {(modelo === 'moderada' || modelo === 'clasica') && <LayoutModerado data={eventoData} estiloActivo={estiloActivo} />}
      {(modelo === 'avanzada' || modelo === 'gala') && (
        <LayoutAvanzado 
          data={eventoData} 
          pasesTotales={pasesFinales} 
          nombreInvitado={invitadoFinal} 
          paseToken={paseTokenData ? token : null}
          nombreBloqueado={nombreBloqueado}
          respuestaPrevia={respuestaPrevia}
          estiloActivo={estiloActivo}
        />
      )}
    </>
  );
}

export default function InvitacionCliente({ modelo, slug }: { modelo: string; slug: string }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center font-serif">Cargando invitación...</div>}>
      <InvitacionContenido modelo={modelo} slug={slug} />
    </Suspense>
  );
}