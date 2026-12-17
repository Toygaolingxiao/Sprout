import { NextResponse } from 'next/server';
import { CHECKLIST_TEMPLATES } from '@/data/seed/templates';
import { APP_VERSION } from '@/data/release-notes';

/** Static health check: no database, no auth (content-first redesign). */
export function GET() {
  return NextResponse.json({
    status: 'ok',
    mode: 'content-first',
    version: APP_VERSION,
    templates: CHECKLIST_TEMPLATES.length,
  });
}
