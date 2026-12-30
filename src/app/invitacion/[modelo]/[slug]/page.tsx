import type { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { EVENTOS } from '@/lib/eventos-config';
import InvitacionCliente from '@/components/invitacion/InvitacionCliente';

type Props = {
  params: Promise<{ modelo: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  let evento: any = null;
  try {
    const { data } = await supabase
      .from('eventos')
      .select('nombre, titulo, frase, fecha, lugar, foto_hero')
      .eq('slug', slug)
      .eq('activo', true)
      .single();

    if (data) {
      evento = data;
    } else {
      // @ts-ignore
      evento = EVENTOS[slug] || null;
    }
  } catch {
    // @ts-ignore
    evento = EVENTOS[slug] || null;
  }

  if (!evento) {
    return {
      title: 'Invitación Digital | Nuestra Invitación',
    };
  }

  const tituloCompleto = `${evento.nombre} • ${evento.titulo || 'Invitación'}`;
  const descripcion = [evento.fecha, evento.lugar, evento.frase].filter(Boolean).join(' • ');

  return {
    title: `${tituloCompleto} | Nuestra Invitación`,
    description: descripcion,
    openGraph: {
      title: tituloCompleto,
      description: descripcion,
      type: 'website',
      images: evento.foto_hero ? [{ url: evento.foto_hero, width: 1200, height: 630, alt: tituloCompleto }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: tituloCompleto,
      description: descripcion,
      images: evento.foto_hero ? [evento.foto_hero] : [],
    },
  };
}

export default async function Page({ params }: Props) {
  const { modelo, slug } = await params;
  return <InvitacionCliente modelo={modelo} slug={slug} />;
}