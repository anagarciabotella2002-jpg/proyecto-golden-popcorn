import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { CatalogClient } from '../../data/supabaseCatalog';

const buttonClass = 'min-h-10 rounded-lg border border-highlight/50 px-3 text-sm font-bold text-highlight hover:bg-canvas disabled:opacity-60';
const inputClass = 'mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2';

export function CatalogAdminGate({ client, children }: { client: CatalogClient; children: ReactNode }) {
  const [session, setSession] = useState<Session | null>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, [client]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    setError('');
    setBusy(true);
    try {
      const result = await client.auth.signInWithPassword({
        email: String(fields.get('email') ?? '').trim(),
        password: String(fields.get('password') ?? ''),
      });
      if (result.error) throw result.error;
    } catch {
      setError('No se pudo iniciar sesión. Revisa tus datos e inténtalo de nuevo.');
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setError('');
    setBusy(true);
    try {
      const result = await client.auth.signOut({ scope: 'local' });
      if (result.error) throw result.error;
    } catch {
      setError('No se pudo cerrar la sesión. Inténtalo de nuevo.');
    } finally {
      setBusy(false);
    }
  }

  const signOutButton = <button type="button" className={buttonClass} disabled={busy} onClick={() => void signOut()}>Cerrar sesión</button>;
  const errorMessage = error && <p role="alert" className="mt-4 text-sm text-highlight">{error}</p>;

  if (session?.user.app_metadata.catalog_admin === true) {
    return (
      <>
        <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
          {signOutButton}
          {errorMessage}
        </div>
        {children}
      </>
    );
  }

  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <a href="/" className="text-sm font-semibold text-highlight hover:underline">← Volver a la portada</a>
      <h1 className="mt-5 text-3xl font-black">Administración</h1>
      {session === undefined ? <p role="status" className="mt-4 text-muted">Comprobando la sesión…</p> : session ? (
        <>
          <p className="my-4 text-muted">Esta cuenta no tiene permisos para administrar el catálogo.</p>
          {signOutButton}
        </>
      ) : (
        <form className="mt-5 grid gap-4" onSubmit={signIn}>
          <label className="text-sm font-semibold">
            Correo electrónico
            <input className={inputClass} name="email" type="email" autoComplete="username" required />
          </label>
          <label className="text-sm font-semibold">
            Contraseña
            <input className={inputClass} name="password" type="password" autoComplete="current-password" required />
          </label>
          <button className={buttonClass} disabled={busy}>{busy ? 'Iniciando sesión…' : 'Iniciar sesión'}</button>
        </form>
      )}
      {errorMessage}
    </main>
  );
}
