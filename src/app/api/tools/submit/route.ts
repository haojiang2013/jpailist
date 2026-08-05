import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, domain, origin, category, price, lang, description } = body;
    if (!name || !domain) return NextResponse.json({ error: 'Name and domain required' }, { status: 400 });

    const { error } = await supabase.from('submissions').insert({
      name, domain, description: `${description || ''}\nOrigin: ${origin || ''}, Category: ${category || ''}, Price: ${price || ''}, Lang: ${lang || ''}`,
      status: 'pending',
    });

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
