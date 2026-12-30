import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Evita que Next.js cachee esta respuesta de forma estática
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  // Si configuras CRON_SECRET en las variables de entorno de Vercel, protege el endpoint
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }
  }

  try {
    // Consulta mínima de lectura para mantener activa la base de datos
    const { error } = await supabase
      .from('eventos')
      .select('id')
      .limit(1);

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      message: 'Supabase activo',
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}