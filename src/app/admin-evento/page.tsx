"use client";

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { EVENTOS } from '@/lib/eventos-config';
import { 
  Users, Utensils, Download, RefreshCw, 
  Search, Link as LinkIcon, Check, MessageSquare, 
  AlertCircle, Sparkles, ExternalLink, Lock, ShieldCheck, CheckCircle2, XCircle, Trash2
} from 'lucide-react';
import { toast } from 'sonner';

function AdminContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get('id') || Object.keys(EVENTOS)[0];

  const [eventoData, setEventoData] = useState<any>(null);
  const [cargandoEvento, setCargandoEvento] = useState(true);
  const [confirmados, setConfirmados] = useState<any[]>([]);
  const [pasesEnviados, setPasesEnviados] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  // Seguridad con PIN para el cliente
  const [accesoPermitido, setAccesoPermitido] = useState(false);
  const [pinIngresado, setPinIngresado] = useState("");

  // Generador de Enlaces Únicos
  const [invitadoNombre, setInvitadoNombre] = useState("");
  const [invitadoPases, setInvitadoPases] = useState(2);
  const [generandoPase, setGenerandoPase] = useState(false);
  const [urlPaseGenerada, setUrlPaseGenerada] = useState("");
  const [copiado, setCopiado] = useState(false);
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  useEffect(() => {
    async function cargarDatosEvento() {
      setCargandoEvento(true);
      const { data: dbData } = await supabase
        .from('eventos')
        .select('*')
        .eq('slug', eventId)
        .single();

      let ev: any = null;
      if (dbData) {
        ev = {
          ...dbData,
          id_supabase: dbData.id_supabase || dbData.slug,
          plan: dbData.plan || "gala",
        };
      } else {
        // @ts-ignore
        const configLocal = EVENTOS[eventId];
        if (configLocal) {
          ev = { ...configLocal, plan: "gala" };
        }
      }

      setEventoData(ev);

      if (ev) {
        if (!ev.pin_acceso) {
          setAccesoPermitido(true);
        } else if (typeof window !== "undefined") {
          const authGuardada = sessionStorage.getItem(`panel_auth_${ev.slug || eventId}`);
          setAccesoPermitido(authGuardada === "ok");
        }
      }

      setCargandoEvento(false);
    }

    if (eventId) cargarDatosEvento();
  }, [eventId]);

  useEffect(() => {
    if (eventoData && accesoPermitido) fetchConfirmados();
  }, [eventoData, accesoPermitido]);

  async function fetchConfirmados() {
    setLoading(true);
    const idEvento = eventoData?.id_supabase || eventId;

    const [confRes, pasesRes] = await Promise.all([
      supabase
        .from('confirmaciones')
        .select('*')
        .eq('evento', idEvento)
        .order('created_at', { ascending: false }),
      supabase
        .from('pases_enviados')
        .select('*')
        .eq('evento', idEvento)
        .order('created_at', { ascending: false })
    ]);

    if (!confRes.error) setConfirmados(confRes.data || []);
    if (!pasesRes.error) setPasesEnviados(pasesRes.data || []);
    setLoading(false);
  }

  const verificarPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinIngresado.trim() === eventoData?.pin_acceso?.trim()) {
      setAccesoPermitido(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem(`panel_auth_${eventoData.slug || eventId}`, "ok");
      }
      toast.success("Acceso concedido.");
    } else {
      toast.error("PIN incorrecto.");
    }
  };

  if (cargandoEvento) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6 text-sm font-serif italic text-[#7A7267]">
        Cargando panel de gestión...
      </div>
    );
  }

  if (!eventoData) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md border border-[#EAE4D9]">
          <AlertCircle className="mx-auto text-[#D4A39E] mb-4" size={40} />
          <h2 className="text-xl font-serif italic text-[#2E2820] mb-2">Evento no encontrado</h2>
          <p className="text-xs text-[#7A7267] mb-6">Asegúrate de poner el ID o slug correcto en la URL.</p>
          <a href="/admin" className="px-6 py-3 bg-[#2E2820] text-white rounded-xl font-bold text-xs uppercase tracking-wider">
            Ir al Dashboard General
          </a>
        </div>
      </div>
    );
  }

  if (!accesoPermitido) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6 font-sans">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full border border-[#EAE4D9] text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FAF4F0] text-[#D4A39E] flex items-center justify-center border border-[#D4A39E]/30">
            <Lock size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-serif italic text-[#2E2820]">{eventoData.nombre}</h2>
            <p className="text-xs text-[#7A7267] mt-1">Panel Privado de Anfitriones. Ingresa tu PIN para ver la lista de invitados.</p>
          </div>
          <form onSubmit={verificarPin} className="space-y-3">
            <input
              type="password"
              inputMode="numeric"
              value={pinIngresado}
              onChange={(e) => setPinIngresado(e.target.value)}
              placeholder="PIN de 4 dígitos"
              className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#EAE4D9] rounded-xl text-center font-mono text-sm outline-none focus:border-[#D4A39E]"
              required
            />
            <button
              type="submit"
              className="w-full py-3.5 bg-[#2E2820] hover:bg-black text-white rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              Ingresar al Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  const asistentes = confirmados.filter(inv => (Number(inv.adultos) || 0) + (Number(inv.ninos) || 0) > 0);
  const totalAdultos = asistentes.reduce((acc, inv) => acc + (Number(inv.adultos) || 0), 0);
  const totalNinos = asistentes.reduce((acc, inv) => acc + (Number(inv.ninos) || 0), 0);
  const totalPersonas = totalAdultos + totalNinos;
  const totalIngresados = asistentes
    .filter(inv => inv.ingresado)
    .reduce((acc, inv) => acc + (Number(inv.adultos) || 0) + (Number(inv.ninos) || 0), 0);

  const listaFiltrada = confirmados.filter(inv => 
    inv.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
    inv.alergias?.toLowerCase().includes(busqueda.toLowerCase()) ||
    inv.mesa?.toLowerCase().includes(busqueda.toLowerCase())
  );

  const modeloRaw = eventoData.plan || "gala";
  const modeloNombre = modeloRaw === "avanzada" || modeloRaw === "gala" ? "Gala" : modeloRaw === "moderada" || modeloRaw === "clasica" ? "Clásica" : "Básica";

  const generarPaseUnico = async () => {
    if (!invitadoNombre.trim()) {
      toast.error("Escribe el nombre del invitado o familia primero.");
      return;
    }
    setGenerandoPase(true);
    const idEvento = eventoData.id_supabase || eventId;

    const { data, error } = await supabase
      .from('pases_enviados')
      .insert([{
        evento: idEvento,
        nombre_invitado: invitadoNombre.trim(),
        pases_asignados: invitadoPases
      }])
      .select('*')
      .single();

    setGenerandoPase(false);
    if (error || !data) {
      toast.error("Error al generar pase único: " + (error?.message || ""));
      return;
    }

    const link = `${baseUrl}/invitacion/${modeloRaw}/${eventoData.slug || eventId}?t=${data.id}`;
    setUrlPaseGenerada(link);
    setPasesEnviados(prev => [data, ...prev]);
    navigator.clipboard.writeText(link);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
    toast.success(`Pase único generado y copiado para ${invitadoNombre.trim()}`);
  };

  const copiarUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiado(true);
    toast.success("Enlace copiado al portapapeles.");
    setTimeout(() => setCopiado(false), 2000);
  };

  const enviarWhatsAppInvitado = (nombre: string, url: string) => {
    const textoMensaje = encodeURIComponent(
      `¡Hola ${nombre}! Nos hace mucha ilusión invitarte a nuestro evento. Aquí tienes tu pase digital personalizado:\n\n${url}\n\n¡Por favor confírmanos tu asistencia!`
    );
    window.open(`https://wa.me/?text=${textoMensaje}`, "_blank");
  };

  const eliminarPaseEnviado = async (id: string) => {
    const { error } = await supabase.from('pases_enviados').delete().eq('id', id);
    if (!error) {
      setPasesEnviados(prev => prev.filter(p => p.id !== id));
      toast.info("Pase revocado.");
    }
  };

  const exportarExcel = () => {
    if (confirmados.length === 0) return;
    const encabezados = ["Invitado", "Estatus", "Adultos", "Niños", "Total Personas", "Mesa", "Ingresó al Salón", "Detalles / Alergias / Música", "Fecha Registro"];
    const filas = confirmados.map(inv => {
      const tot = (Number(inv.adultos) || 0) + (Number(inv.ninos) || 0);
      return [
        `"${(inv.nombre || '').replace(/"/g, '""')}"`,
        tot > 0 ? "Confirmado" : "No asistirá",
        inv.adultos || 0,
        inv.ninos || 0,
        tot,
        `"${(inv.mesa || 'Sin asignar').replace(/"/g, '""')}"`,
        inv.ingresado ? "Sí" : "Pendiente",
        `"${(inv.alergias || '').replace(/"/g, '""')}"`,
        inv.created_at ? new Date(inv.created_at).toLocaleString() : ''
      ];
    });
    const csvString = "\uFEFF" + [encabezados.join(","), ...filas.map(f => f.join(","))].join("\n");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `lista_invitados_${eventId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const actualizarMesaInvitado = async (id: string, nuevaMesa: string) => {
    const { error } = await supabase
      .from('confirmaciones')
      .update({ mesa: nuevaMesa.trim() })
      .eq('id', id);

    if (!error) {
      setConfirmados(prev => prev.map(inv => inv.id === id ? { ...inv, mesa: nuevaMesa.trim() } : inv));
      toast.success("Mesa guardada");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2E2820] p-4 md:p-10 font-sans antialiased">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Cabecera */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 md:p-8 rounded-3xl border border-[#EAE4D9] shadow-sm">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAF4F0] border border-[#D4A39E]/30 rounded-full text-[#D4A39E] text-[11px] font-bold uppercase tracking-wider mb-2">
              <Sparkles size={13} /> Gestión de Invitados
            </div>
            <h1 className="text-3xl md:text-4xl font-serif italic text-[#2E2820]">
              {eventoData.nombre}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#7A7267] mt-1 font-medium">
              <span>{eventoData.titulo} • Plan: <strong className="uppercase text-[#D4A39E]">{modeloNombre}</strong></span>
              {eventoData.pin_acceso && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#FAF9F6] border border-[#EAE4D9] rounded-lg text-[11px] font-mono">
                  <ShieldCheck size={12} className="text-[#8E9B8E]" /> PIN Recepción: <strong>{eventoData.pin_acceso}</strong>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={fetchConfirmados}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#FAF9F6] hover:bg-[#F2EFE9] border border-[#EAE4D9] rounded-xl text-xs font-bold text-[#554E45] transition-colors cursor-pointer"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Actualizar
            </button>

            <button
              onClick={exportarExcel}
              disabled={confirmados.length === 0}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-all shadow-md active:scale-95 cursor-pointer ${
                confirmados.length === 0 ? "bg-slate-300 cursor-not-allowed" : "bg-[#8E9B8E] hover:bg-[#7D8B7D] shadow-[#8E9B8E]/20"
              }`}
            >
              <Download size={15} />
              Descargar Excel
            </button>
          </div>
        </div>

        {/* Métricas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-3xl border border-[#EAE4D9] shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF4F0] text-[#D4A39E] flex items-center justify-center">
              <Users size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#A89F91] tracking-wider">Confirmados</p>
              <p className="text-3xl font-serif font-bold text-[#2E2820]">{totalPersonas}</p>
              <p className="text-[10px] text-[#8A8177]">{totalAdultos} Ad. • {totalNinos} Niñ.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EAE4D9] shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#A89F91] tracking-wider">En el Salón</p>
              <p className="text-3xl font-serif font-bold text-[#2E2820]">{totalIngresados}</p>
              <p className="text-[10px] text-[#8A8177]">de {totalPersonas} lugares</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EAE4D9] shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF6EE] text-[#C5A880] flex items-center justify-center">
              <Utensils size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#A89F91] tracking-wider">Grupos / Familias</p>
              <p className="text-3xl font-serif font-bold text-[#2E2820]">{asistentes.length}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EAE4D9] shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-400 flex items-center justify-center">
              <XCircle size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#A89F91] tracking-wider">Declinaron</p>
              <p className="text-3xl font-serif font-bold text-[#2E2820]">{confirmados.length - asistentes.length}</p>
            </div>
          </div>
        </div>

        {/* Generador de Enlaces Únicos */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-[#EAE4D9] shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF4F0] text-[#D4A39E] flex items-center justify-center">
              <LinkIcon size={18} />
            </div>
            <div>
              <h2 className="text-lg font-serif italic text-[#2E2820] font-bold">Generar Pase Único e Intransferible</h2>
              <p className="text-xs text-[#7A7267]">Cada enlace bloquea el nombre, los pases asignados y permite una sola confirmación.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="text-[10px] font-bold uppercase text-[#8A8177] tracking-wider block mb-1">
                Familia o Invitado *
              </label>
              <input
                value={invitadoNombre}
                onChange={(e) => {
                  setInvitadoNombre(e.target.value);
                  setUrlPaseGenerada("");
                }}
                placeholder="Ej. Familia Martínez o Lic. Roberto García"
                className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#EAE4D9] rounded-xl text-xs text-[#2E2820] outline-none focus:border-[#D4A39E]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-[#8A8177] tracking-wider block mb-1">
                Pases Reservados
              </label>
              <select
                value={invitadoPases}
                onChange={(e) => {
                  setInvitadoPases(parseInt(e.target.value));
                  setUrlPaseGenerada("");
                }}
                className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#EAE4D9] rounded-xl text-xs outline-none focus:border-[#D4A39E] cursor-pointer font-bold text-[#2E2820]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Pase Personal' : 'Pases'}</option>
                ))}
              </select>
            </div>

            <button
              onClick={generarPaseUnico}
              disabled={generandoPase || !invitadoNombre.trim()}
              className="w-full py-2.5 px-5 bg-[#2E2820] hover:bg-black disabled:bg-slate-300 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              {generandoPase ? "Generando..." : "Generar Enlace Único"}
            </button>
          </div>

          {urlPaseGenerada && (
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-[#F2EFE9]">
              <input 
                readOnly
                value={urlPaseGenerada}
                className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#EAE4D9] rounded-xl text-xs font-mono text-[#554E45] select-all"
              />

              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  onClick={() => copiarUrl(urlPaseGenerada)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-5 py-3 bg-[#2E2820] hover:bg-black text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer uppercase tracking-wider"
                >
                  {copiado ? <Check size={15} /> : <LinkIcon size={15} />}
                  {copiado ? "¡Copiado!" : "Copiar"}
                </button>

                <button
                  onClick={() => enviarWhatsAppInvitado(invitadoNombre, urlPaseGenerada)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-5 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer uppercase tracking-wider"
                >
                  <MessageSquare size={15} />
                  WhatsApp
                </button>

                <a
                  href={urlPaseGenerada}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#FAF9F6] hover:bg-[#F2EFE9] border border-[#EAE4D9] text-[#554E45] rounded-xl transition-colors"
                  title="Abrir vista previa"
                >
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          )}

          {/* Historial rápido de Pases Enviados */}
          {pasesEnviados.length > 0 && (
            <div className="pt-4 border-t border-[#F2EFE9] space-y-2">
              <p className="text-[10px] uppercase font-bold text-[#8A8177] tracking-wider">
                Pases Generados ({pasesEnviados.length})
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                {pasesEnviados.map((p) => {
                  const link = `${baseUrl}/invitacion/${modeloRaw}/${eventoData.slug || eventId}?t=${p.id}`;
                  return (
                    <div key={p.id} className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#FAF9F6] border border-[#EAE4D9] rounded-xl text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-[#2E2820] truncate">{p.nombre_invitado}</p>
                        <p className="text-[10px] text-[#7A7267]">
                          {p.pases_asignados} {p.pases_asignados === 1 ? 'pase' : 'pases'} •{" "}
                          <span className={p.confirmado ? "text-emerald-600 font-bold" : "text-amber-600 font-semibold"}>
                            {p.confirmado ? "Respondido ✓" : "Pendiente"}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => copiarUrl(link)}
                          className="p-1.5 hover:bg-white rounded-lg text-[#554E45] cursor-pointer"
                          title="Copiar enlace"
                        >
                          <LinkIcon size={13} />
                        </button>
                        <button
                          onClick={() => enviarWhatsAppInvitado(p.nombre_invitado, link)}
                          className="p-1.5 hover:bg-white rounded-lg text-[#25D366] cursor-pointer"
                          title="Enviar por WhatsApp"
                        >
                          <MessageSquare size={13} />
                        </button>
                        {!p.confirmado && (
                          <button
                            onClick={() => eliminarPaseEnviado(p.id)}
                            className="p-1.5 hover:bg-red-50 rounded-lg text-red-400 cursor-pointer"
                            title="Revocar pase pendiente"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Tabla de Confirmados */}
        <div className="bg-white rounded-3xl border border-[#EAE4D9] shadow-xs overflow-hidden space-y-4 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-serif italic text-[#2E2820]">Lista Oficial de Asistencia</h3>
              <p className="text-xs text-[#8A8177]">Respuestas en tiempo real registradas por los invitados.</p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A89F91]" size={15} />
              <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por nombre, mesa o nota..."
                className="w-full pl-9 pr-4 py-2 bg-[#FAF9F6] border border-[#EAE4D9] rounded-xl text-xs text-[#2E2820] outline-none focus:border-[#D4A39E]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F6] border-y border-[#EAE4D9] text-[10px] uppercase tracking-wider font-bold text-[#8A8177]">
                  <th className="p-4">Invitado / Familia</th>
                  <th className="p-4 text-center">Lugares</th>
                  <th className="p-4 text-center">Mesa Asignada</th>
                  <th className="p-4">Notas / Alergias / Canción</th>
                  <th className="p-4">Fecha Registro</th>
                  <th className="p-4 text-right">Boleto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE9] text-sm">
                {listaFiltrada.map((inv) => {
                  const noAsiste = (Number(inv.adultos) || 0) + (Number(inv.ninos) || 0) === 0;
                  return (
                    <tr key={inv.id} className="hover:bg-[#FAF9F6]/80 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-[#2E2820]">{inv.nombre}</p>
                          {inv.ingresado && (
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[9px] font-bold uppercase">
                              Ingresó ✓
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[#A89F91] font-mono">FOLIO #{String(inv.id).padStart(4, '0')}</p>
                      </td>

                      <td className="p-4 text-center">
                        {noAsiste ? (
                          <span className="inline-block px-3 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-200 text-[11px] font-bold">
                            No asistirá
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] text-[#7A623A] border border-[#E5D7C0] text-xs font-bold font-sans">
                            <span>{inv.adultos || 0} Ad.</span>
                            {inv.ninos > 0 && <span className="text-[#D4A39E] font-semibold">• {inv.ninos} Niñ.</span>}
                          </span>
                        )}
                      </td>

                      <td className="p-4 text-center">
                        {!noAsiste ? (
                          <input
                            defaultValue={inv.mesa || ""}
                            onBlur={(e) => actualizarMesaInvitado(inv.id, e.target.value)}
                            placeholder="Ej: Mesa 4"
                            className="w-24 px-2.5 py-1.5 text-center text-xs font-bold bg-[#FAF9F6] border border-[#EAE4D9] rounded-xl outline-none focus:border-[#D4A39E] text-[#2E2820]"
                          />
                        ) : (
                          <span className="text-xs text-[#C5BDB2]">—</span>
                        )}
                      </td>

                      <td className="p-4 text-xs text-[#554E45] max-w-sm">
                        {inv.alergias ? (
                          <span className="inline-block bg-[#FAF6EE] border border-[#E5D7C0] text-[#7A623A] px-2.5 py-1 rounded-lg">
                            {inv.alergias}
                          </span>
                        ) : (
                          <span className="text-[#C5BDB2] italic">Sin notas especiales</span>
                        )}
                      </td>

                      <td className="p-4 text-xs text-[#8A8177] whitespace-nowrap">
                        {inv.created_at ? new Date(inv.created_at).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }) : '—'}
                      </td>

                      <td className="p-4 text-right">
                        {!noAsiste ? (
                          <a
                            href={`/pase/${inv.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FAF9F6] hover:bg-[#FAF4F0] border border-[#EAE4D9] text-[#554E45] hover:text-[#D4A39E] rounded-xl text-xs font-bold transition-colors"
                            title="Ver Pase Digital"
                          >
                            <span>Pase</span>
                            <span className="text-[10px]">↗</span>
                          </a>
                        ) : (
                          <span className="text-xs text-[#C5BDB2]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {confirmados.length === 0 && !loading && (
              <div className="p-16 text-center text-[#A89F91] font-serif italic text-sm">
                Aún no hay confirmaciones registradas para este evento.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-sm font-serif italic text-[#7A7267]">Cargando panel...</div>}>
      <AdminContent />
    </Suspense>
  );
}