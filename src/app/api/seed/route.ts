import { NextResponse } from 'next/server';

/**
 * Content-first redesign: account/sharing/billing endpoints are retired.
 * The previous implementation remains in git history; this route now
 * answers 410 Gone without touching any backend.
 */
function gone() {
  return NextResponse.json(
    { error: 'gone', message: 'This endpoint was retired in the content-first redesign.' },
    { status: 410 },
  );
}

export function GET() { return gone(); }
export function POST() { return gone(); }
export function PUT() { return gone(); }
export function PATCH() { return gone(); }
export function DELETE() { return gone(); }
