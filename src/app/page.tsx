"use client";

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, Mail, Music, Users, MessageCircle, Heart, 
  Star, Baby, Cake, QrCode, Sparkles, ExternalLink, Palette
} from 'lucide-react';

export default function LandingPage() {
  const preciosRef = useRef<null | HTMLDivElement>(null);
  const demosRef = useRef<null | HTMLDivElement>(null);

  const colores = {
    rosa: "text-[#D4A39E]",
    rosaBg: "bg-[#D4A39E]",
    verde: "text-[#8E9B8E]",
    verdeBg: "bg-[#8E9B8E]",
    gris: "text-[#2E2820]",
    grisBg: "bg-[#2E2820]",
    crema: "bg-[#FAF9F6]"
  };

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const contactarWhatsApp = (paquete: string) => {
    const mensaje = `¡Hola! Me encantó su página. Me interesa solicitar información sobre ${paquete}.`;
    window.open(`https://wa.me/5218442995994?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  // Catálogo real de eventos y sus estilos disponibles para Demo
  const estilosBoda = [
    {
      nombre: "Crema Artesanal",
      desc: "Papelería fina clásica con sello de cera",
      color: "bg-[#F7F4EE] text-[#33302C] border-[#D8C7A5]",
      punto: "bg-[#B89764]",
      url: "/invitacion/avanzada/boda-ana-y-juan?estilo=crema_lujo&p=2&invitado=Familia+Ejemplo"
    },
    {
      nombre: "Black Tie Gala",
      desc: "Etiqueta nocturna en ónix y oro",
      color: "bg-[#141414] text-[#FAF8F5] border-[#D4AF37]/50",
      punto: "bg-[#D4AF37]",
      url: "/invitacion/avanzada/boda-ana-y-juan?estilo=black_tie&p=2&invitado=Familia+Ejemplo"
    },
    {
      nombre: "Jardín & Olivo",
      desc: "Hacienda y viñedo con sobre botánico",
      color: "bg-[#EDF2EB] text-[#20291D] border-[#8DA585]",
      punto: "bg-[#43573E]",
      url: "/invitacion/avanzada/boda-ana-y-juan?estilo=verde_olivo&p=2&invitado=Familia+Ejemplo"
    }
  ];

  const otrosEventos = [
    {
      titulo: "XV Años",
      subtitulo: "Elegancia, vals y pista de baile",
      icono: <Star size={22} />,
      colorIcono: "text-[#C76A82] bg-[#FDF6F8] border-[#F4D3DC]",
      estilos: [
        { nombre: "Rose Gold Glam", url: "/invitacion/avanzada/xv-sofia?estilo=rosa_glam&p=2&invitado=Familia+Ejemplo", punto: "bg-[#C76A82]" },
        { nombre: "Azul Cenicienta", url: "/invitacion/avanzada/xv-sofia?estilo=azul_cenicienta&p=2&invitado=Familia+Ejemplo", punto: "bg-[#38BDF8]" },
        { nombre: "Lavanda Etéreo", url: "/invitacion/avanzada/xv-sofia?estilo=lavanda_fairy&p=2&invitado=Familia+Ejemplo", punto: "bg-[#7C3AED]" },
      ]
    },
    {
      titulo: "Cumpleaños",
      subtitulo: "Desde fiestas neon hasta cenas VIP",
      icono: <Cake size={22} />,
      colorIcono: "text-[#A855F7] bg-[#F8F5FC] border-[#E5DAF5]",
      estilos: [
        { nombre: "Nightclub VIP", url: "/invitacion/avanzada/irma_cumple?estilo=fiesta_vip&p=2&invitado=Invitado+VIP", punto: "bg-[#A855F7]" },
        { nombre: "Champagne & Glam", url: "/invitacion/avanzada/irma_cumple?estilo=dorado_adulto&p=2&invitado=Invitado+VIP", punto: "bg-[#D4AF37]" },
        { nombre: "Sunset Party", url: "/invitacion/avanzada/irma_cumple?estilo=sunset_tropical&p=2&invitado=Invitado+VIP", punto: "bg-[#EA580C]" },
      ]
    },
    {
      titulo: "Bautizos y Comunión",
      subtitulo: "Tonos tiernos y solemnes en familia",
      icono: <Baby size={22} />,
      colorIcono: "text-[#2563EB] bg-[#F3F8FC] border-[#CFE4F7]",
      estilos: [
        { nombre: "Celeste Ángel", url: "/invitacion/avanzada/bautizo-mateo?estilo=celeste_angelical&p=3&invitado=Padrinos", punto: "bg-[#2563EB]" },
        { nombre: "Rosa Perla", url: "/invitacion/avanzada/bautizo-mateo?estilo=rosa_perla&p=3&invitado=Padrinos", punto: "bg-[#DB2777]" },
        { nombre: "Eucalipto & Lino", url: "/invitacion/avanzada/bautizo-mateo?estilo=eucalipto_santo&p=3&invitado=Padrinos", punto: "bg-[#556952]" },
      ]
    }
  ];

  const paquetes = [
    {
      nombre: "Clásica",
      precio: "$500",
      color: "border-[#8E9B8E] border-2",
      popular: false,
      tag: "Ideal Bautizos, Cumples & Eventos Íntimos",
      beneficios: [
        "Invitación Web Interactiva (No es PDF)",
        "Sobre artesanal animado con sello de cera",
        "Música de fondo con reproductor interactivo",
        "Cuenta regresiva en vivo (Días y Horas)",
        "Galería de fotos de momentos especiales",
        "Itinerario con ubicaciones directas en Google Maps",
        "Código de vestimenta (Dress Code)",
        "Mesa de regalos (Amazon, Liverpool, etc.)",
        "Confirmación rápida directa a tu WhatsApp"
      ],
      cta: "Elegir Paquete Clásica",
      demoUrl: "/invitacion/moderada/boda-ana-y-juan",
      demoLabel: "Ver Demo Clásica"
    },
    {
      nombre: "Gala",
      precio: "$1,000",
      color: "border-[#D4A39E] border-2",
      popular: true,
      tag: "Recomendado Bodas & XV Años",
      beneficios: [
        "Todo lo incluido en el Paquete Clásica",
        "Apertura de lujo (Sobre Botánico o Puertas de Gala)",
        "Confirmación RSVP web guardada en base de datos",
        "Control estricto de cupos por familia (Cero colados)",
        "Pase Digital Oficial individual para cada invitado",
        "Código QR único y check-in para la recepcionista",
        "Asignación de Mesas en tiempo real",
        "Galería Lookbook con zoom en pantalla completa",
        "Panel exclusivo para anfitriones con descarga en Excel",
        "Botón para agendar en Google Calendar"
      ],
      cta: "Elegir Paquete Gala",
      demoUrl: "/invitacion/avanzada/boda-ana-y-juan?p=2&invitado=Familia+Ejemplo",
      demoLabel: "Ver Demo Gala"
    }
  ];

  return (
    <div className={`min-h-screen ${colores.crema} font-sans ${colores.gris} antialiased selection:bg-[#D4A39E] selection:text-white`}>
      
      {/* NAVBAR */}
      <nav className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto bg-[#FAF9F6]/85 backdrop-blur-md sticky top-0 z-50 border-b border-[#EAE4D9]">
        <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <h1 className="text-2xl font-serif tracking-tighter italic">
            Nuestra<span className={colores.rosa}>Invitacion</span>
          </h1>
          <p className="text-[8px] uppercase tracking-[0.3em] opacity-60 font-bold">Invitaciones que conectan</p>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => scrollTo(demosRef)}
            className="hidden sm:inline-block text-[#7A7267] hover:text-[#2E2820] transition-colors cursor-pointer"
          >
            Estilos y Demos
          </button>
          <button
            onClick={() => scrollTo(preciosRef)}
            className="px-5 py-2.5 bg-[#2E2820] hover:bg-black text-white rounded-full transition-all cursor-pointer text-[11px]"
          >
            Precios
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="py-20 md:py-28 px-6 text-center max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-xs border border-[#EAE4D9] text-[11px] font-bold uppercase tracking-widest text-[#7A7267]">
              <Heart className={colores.rosa} size={14} fill="currentColor" /> Especialistas en Bodas y Grandes Celebraciones
            </div>
          </div>
          <h2 className="text-5xl md:text-7xl font-serif mb-8 italic tracking-tight leading-tight text-[#2E2820]">
            Tu boda o evento especial <br />
            <span className={colores.rosa}>merece una gran entrada</span>
          </h2>
          <p className="text-base md:text-lg text-[#7A7267] mb-12 max-w-2xl mx-auto leading-relaxed">
            Olvídate de los PDFs pesados y las listas en papel. Diseñamos invitaciones web interactivas con música, confirmación en tiempo real, pases digitales con código QR y control de mesas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollTo(demosRef)}
              className={`${colores.grisBg} hover:bg-black text-white px-10 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-all text-xs uppercase tracking-widest cursor-pointer`}
            >
              Ver Demos y Estilos
            </button>
            <button 
              onClick={() => scrollTo(preciosRef)}
              className={`border-2 border-[#D4A39E] ${colores.rosa} hover:bg-[#D4A39E] hover:text-white px-10 py-4 rounded-full font-bold transition-all text-xs uppercase tracking-widest cursor-pointer`}
            >
              Ver Paquetes ($500 y $1,000)
            </button>
          </div>
        </motion.div>
      </section>

      {/* TRES PILARES DIFERENCIADORES */}
      <section className="py-16 bg-[#FAF4F0]/60 border-y border-[#EAE4D9] px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-white border border-[#D4A39E]/30 flex items-center justify-center text-[#D4A39E] shadow-xs">
              <Music size={22} />
            </div>
            <h3 className="font-serif italic text-lg font-bold text-[#2E2820]">Música y Animación</h3>
            <p className="text-xs text-[#7A7267] leading-relaxed">Sobres con sello de cera o puertas de gala que se abren con tu canción al tocar la pantalla.</p>
          </div>

          <div className="p-6 space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-white border border-[#8E9B8E]/30 flex items-center justify-center text-[#8E9B8E] shadow-xs">
              <QrCode size={22} />
            </div>
            <h3 className="font-serif italic text-lg font-bold text-[#2E2820]">Pases con Código QR</h3>
            <p className="text-xs text-[#7A7267] leading-relaxed">Cada invitado recibe su boleto digital oficial con mesa asignada para agilizar el acceso en puerta.</p>
          </div>

          <div className="p-6 space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-white border border-[#C5A880]/30 flex items-center justify-center text-[#C5A880] shadow-xs">
              <Users size={22} />
            </div>
            <h3 className="font-serif italic text-lg font-bold text-[#2E2820]">Cero Colados</h3>
            <p className="text-xs text-[#7A7267] leading-relaxed">Tú defines cuántos pases otorgas por enlace y el sistema bloquea registros extra.</p>
          </div>
        </div>
      </section>

      {/* CATÁLOGO DE ESTILOS Y DEMOS POR CELEBRACIÓN */}
      <section ref={demosRef} className="py-24 bg-white px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF4F0] border border-[#D4A39E]/30 rounded-full text-[#D4A39E] text-[10px] font-bold uppercase tracking-wider mb-1">
              <Palette size={12} /> Catálogo Interactivo
            </div>
            <h3 className="text-3xl md:text-5xl font-serif italic text-[#2E2820]">Prueba nuestros estilos en vivo</h3>
            <p className="text-xs text-[#7A7267] max-w-xl mx-auto">
              Haz clic en cualquiera de nuestros 12 diseños para abrir una invitación real en tu pantalla y probar cómo la vivirán tus invitados.
            </p>
          </div>

          {/* TARJETA PROTAGONISTA: BODAS (Mercado Principal) */}
          <div className="bg-[#FAF9F6] border-2 border-[#D4A39E]/40 rounded-[2.5rem] p-8 md:p-10 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EAE4D9] pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white border border-[#D4A39E]/30 flex items-center justify-center text-[#D4A39E] shadow-xs shrink-0">
                  <Heart size={26} fill="currentColor" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] font-black text-[#D4A39E]">Nuestra Especialidad</span>
                  <h4 className="text-3xl font-serif italic text-[#2E2820]">Bodas</h4>
                  <p className="text-xs text-[#7A7267]">Papelería clásica, etiqueta nocturna Black Tie o bodas en jardín y viñedo.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {estilosBoda.map((est, idx) => (
                <a
                  key={idx}
                  href={est.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-5 rounded-2xl border transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between gap-4 ${est.color}`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className={`w-3.5 h-3.5 rounded-full ${est.punto} ring-2 ring-white/50`} />
                      <ExternalLink size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h5 className="font-serif italic text-lg font-bold">{est.nombre}</h5>
                    <p className="text-[11px] opacity-75 leading-snug font-sans">{est.desc}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-80 group-hover:underline">
                    Abrir Demo en Vivo →
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* OTRAS CELEBRACIONES CON ESTILOS CREADOS (XV AÑOS, CUMPLEAÑOS, BAUTIZOS) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otrosEventos.map((ev, i) => (
              <div key={i} className="bg-[#FAF9F6] border border-[#EAE4D9] rounded-3xl p-6 space-y-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-xs ${ev.colorIcono}`}>
                    {ev.icono}
                  </div>
                  <div>
                    <h4 className="text-2xl font-serif italic text-[#2E2820]">{ev.titulo}</h4>
                    <p className="text-xs text-[#7A7267]">{ev.subtitulo}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#EAE4D9]">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#A89F91] block">
                    Ver Demos Disponibles:
                  </span>
                  <div className="space-y-2">
                    {ev.estilos.map((est, j) => (
                      <a
                        key={j}
                        href={est.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-3.5 py-2.5 bg-white hover:bg-[#FAF4F0] border border-[#EAE4D9] hover:border-[#D4A39E] rounded-xl text-xs font-semibold text-[#2E2820] transition-all group"
                      >
                        <span className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${est.punto}`} />
                          {est.nombre}
                        </span>
                        <ExternalLink size={13} className="text-[#A89F91] group-hover:text-[#D4A39E]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PAQUETES Y PRECIOS (2 PLANES: CLÁSICA $500 Y GALA $1,000) */}
      <section ref={preciosRef} className="py-28 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#A89F91]">Precios Transparentes • Pago Único</span>
          <h3 className="text-4xl md:text-5xl font-serif italic text-[#2E2820]">Elige la experiencia para tu evento</h3>
          <div className={`h-0.5 w-16 ${colores.rosaBg} mx-auto mt-4`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
          {paquetes.map((p, i) => (
            <div 
              key={i} 
              className={`bg-white p-8 md:p-10 rounded-[3rem] shadow-xl relative flex flex-col justify-between transition-all hover:shadow-2xl ${p.color}`}
            >
              {p.popular && (
                <span className={`absolute -top-3.5 left-1/2 -translate-x-1/2 ${colores.rosaBg} text-white px-5 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-xs whitespace-nowrap`}>
                  ★ La Favorita para Bodas y XV
                </span>
              )}

              <div>
                <div className="mb-4">
                  <span className="text-[10px] uppercase font-bold text-[#A89F91] tracking-wider block">{p.tag}</span>
                  <h4 className="text-3xl font-serif italic text-[#2E2820]">Paquete {p.nombre}</h4>
                </div>

                <div className="mb-8 pb-6 border-b border-[#F2EFE9]">
                  <span className="text-5xl font-serif font-bold text-[#2E2820] tracking-tight">{p.precio}</span>
                  <span className="text-xs font-sans text-[#A89F91] uppercase tracking-wider ml-1.5 font-bold">MXN</span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {p.beneficios.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-xs text-[#554E45] leading-relaxed">
                      <Check size={16} className={`${p.popular ? colores.rosa : colores.verde} shrink-0 mt-0.5`} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <a
                  href={p.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl border-2 border-[#EAE4D9] hover:border-[#2E2820] text-[#2E2820] font-bold uppercase tracking-widest text-[11px] transition-all"
                >
                  <Sparkles size={14} className={p.popular ? colores.rosa : colores.verde} />
                  <span>{p.demoLabel}</span>
                  <ExternalLink size={13} />
                </a>

                <button 
                  onClick={() => contactarWhatsApp(`el Paquete ${p.nombre} (${p.precio} MXN)`)}
                  className={`w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-[11px] transition-all cursor-pointer shadow-xs active:scale-95 ${
                    p.popular 
                      ? 'bg-[#2E2820] hover:bg-black text-white shadow-md' 
                      : colores.verdeBg + ' hover:bg-[#7D8B7D] text-white shadow-md shadow-[#8E9B8E]/30'
                  }`}
                >
                  {p.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#A89F91] mt-12 font-sans italic">
          * Pago único por evento. Sin cobros por invitado y activa durante toda tu celebración.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-[#EAE4D9] text-center bg-white">
        <div className="mb-8">
          <h4 className="text-2xl font-serif italic mb-1 text-[#2E2820]">Nuestra<span className={colores.rosa}>Invitacion</span></h4>
          <p className="text-[9px] text-[#A89F91] uppercase tracking-[0.4em]">Invitaciones que conectan • Hecho en México</p>
        </div>
        <div className="flex gap-6 justify-center mb-8 text-[#A89F91]">
          <button onClick={() => contactarWhatsApp("información general")} className="hover:text-[#D4A39E] transition-colors cursor-pointer">
            <MessageCircle size={20} />
          </button>
          <a href="mailto:contacto@nuestrainvitacion.com" className="hover:text-[#D4A39E] transition-colors">
            <Mail size={20} />
          </a>
        </div>
        <p className="text-[10px] text-[#C5BDB2] uppercase tracking-widest">© 2026 Nuestra Invitación. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}