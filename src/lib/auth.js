import {createClient} from '@supabase/supabase-js';

const projectUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
const validProjectUrl = projectUrl && /^https?:\/\//i.test(projectUrl) && URL.canParse(projectUrl);

export const supabase = validProjectUrl && publishableKey
  ? createClient(projectUrl, publishableKey, {auth: {flowType: 'pkce'}})
  : null;

export const nextPageKey = 'safe-walk:login-next';

export function nextPage(path) {
  const fallback = '/map.html';
  if (!path?.startsWith('/') || !URL.canParse(path, location.origin)) return fallback;
  const url = new URL(path, location.origin);
  const pathname = url.pathname.replace(/^(\/map|\/connections)$/, '$1.html');
  if (url.origin !== location.origin || !['/map.html', '/connections.html'].includes(pathname)) return fallback;
  return pathname + url.search + url.hash;
}

export async function currentUser() {
  const {data: {session}, error} = await supabase.auth.getSession();
  if (error) throw error;
  if (!session) return null;

  const {data: {user}, error: userError} = await supabase.auth.getUser();
  if (userError) throw userError;
  return user;
}
