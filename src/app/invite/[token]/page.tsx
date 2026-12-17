// Retired in the content-first redesign: proxy redirects this route to a content page.
export const dynamic = 'force-dynamic';

import { InviteClient } from './invite-client';
import { getAuthUser } from '@/lib/supabase/server';

interface Props {
  params: Promise<{ token: string }>;
}

export default async function InvitePage({ params }: Props) {
  const { token } = await params;
  const user = await getAuthUser();
  return <InviteClient token={token} isAuthenticated={Boolean(user)} />;
}
