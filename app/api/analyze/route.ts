import { NextRequest, NextResponse } from 'next/server';
import type { AuditResponse } from '@/types/audit';

const WEBHOOK_URL =
  'https://n8n.marsbenitez.dev/webhook-test/2c010641-92a8-4cd9-8294-5ec19fa8483a';

export async function POST(req: NextRequest) {
  let url: string;
  try {
    const body = await req.json();
    url = body.url;
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid URL.' },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  try {
    const upstream = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, plan: 'free', user_id: 'demo-user' }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { success: false, error: `Upstream error: ${upstream.status}` },
        { status: 502 }
      );
    }

    const data: AuditResponse = await upstream.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { success: false, error: 'Could not reach audit service. Please try again.' },
      { status: 503 }
    );
  }
}
