import { NextResponse } from 'next/server';
import { getChatResponse } from '@/utils/gemini';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages, language } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const reply = await getChatResponse(messages, null, language);

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error('Error in chat API route:', error);
    return NextResponse.json({ error: error.message || 'Failed to get AI response' }, { status: 500 });
  }
}
