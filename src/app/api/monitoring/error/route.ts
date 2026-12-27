import { NextResponse } from 'next/server';
import { captureException } from '@/lib/monitoring/sentry';
import { rateLimit } from '@/lib/security/rate-limit';
import { originAllowed } from '@/lib/security/origin';

/** message (500) + stack (4000) + name/digest fit well inside this. */
const MAX_BODY_BYTES = 16 * 1024;

export async function POST(request: Request) {
  // Only our own pages may report errors; otherwise anyone could inject
  // junk events into Sentry (or burn its quota) from anywhere.
  if (!originAllowed(request)) {
    return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!rateLimit(`monitor:${ip}`, 30, 60 * 60 * 1000).ok) {
    return NextResponse.json({ ok: true });
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413 });
  }
  const raw = await request.text().catch(() => '');
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413 });
  }

  let record: Record<string, unknown>;
  try {
    const body: unknown = JSON.parse(raw || 'null');
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    record = body as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const message = typeof record.message === 'string' ? record.message.slice(0, 500) : 'Unknown client error';
  const error = new Error(message);
  error.name = typeof record.name === 'string' ? record.name.slice(0, 80) : 'Error';
  if (typeof record.stack === 'string') error.stack = record.stack.slice(0, 4000);

  await captureException(error, {
    source: 'client',
    digest: typeof record.digest === 'string' ? record.digest.slice(0, 80) : '',
  });

  return NextResponse.json({ ok: true });
}
