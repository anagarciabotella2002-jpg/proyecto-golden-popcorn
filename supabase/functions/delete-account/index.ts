import { createClient } from 'npm:@supabase/supabase-js@2.120.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, x-client-info, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const uuid = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function reply(status: number) {
  return Response.json({ deleted: status === 200 }, { status, headers: { ...corsHeaders, 'Cache-Control': 'no-store' } });
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders });
  if (request.method !== 'POST') return reply(405);

  const token = request.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return reply(401);

  try {
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: { user: caller }, error: authError } = await client.auth.getUser(token);
    if (authError || !caller) return reply(401);
    if (caller.is_anonymous || caller.app_metadata.catalog_admin !== true
      || (caller.banned_until && Date.parse(caller.banned_until) > Date.now())) return reply(403);

    const body = await request.json().catch(() => null);
    if (typeof body?.userId !== 'string' || !uuid.test(body.userId)) return reply(400);
    const userId = body.userId.toLowerCase();
    if (caller.id === userId) return reply(403);

    const { data: { user }, error: userError } = await client.auth.admin.getUserById(userId);
    if (userError) return reply(userError.status === 404 ? 404 : 502);
    if (!user || user.deleted_at) return reply(404);
    if (user.app_metadata.catalog_admin === true) return reply(403);

    // Usa la API de Storage para retirar los archivos reales antes de eliminar su cuenta de Auth.
    const avatars = client.storage.from('profile-avatars');
    const limit = 100;
    while (true) {
      const { data: files, error } = await avatars.list(userId, { limit });
      if (error) return reply(502);
      const paths = files.filter(({ id }) => id).map(({ name }) => `${userId}/${name}`);
      if (paths.length) {
        const { error: removeError } = await avatars.remove(paths);
        if (removeError) return reply(502);
      }
      if (files.length < limit || paths.length === 0) break;
    }

    const { error: deleteError } = await client.auth.admin.deleteUser(userId);
    if (deleteError) return reply(deleteError.status === 404 ? 404 : 502);
    return reply(200);
  } catch {
    return reply(500);
  }
});
