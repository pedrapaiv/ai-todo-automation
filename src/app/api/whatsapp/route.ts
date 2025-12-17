import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const message =
      body?.message ||
      body?.text ||
      body?.data?.message ||
      '';

    //  FILTRO OBRIGATÓRIO
    if (!message.includes('#to-do list')) {
      return NextResponse.json({
        status: 'ignored',
        reason: 'Missing hashtag',
      });
    }

    // Mock de resposta (depois vira IA)
    return NextResponse.json({
      reply: 'Task received ✅ (AI will process this later)',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'WhatsApp error' },
      { status: 500 }
    );
  }
}