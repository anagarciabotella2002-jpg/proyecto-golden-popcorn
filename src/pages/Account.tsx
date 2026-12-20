import { useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { AccountAccess } from '../components/account/AccountAccess';
import { PasswordRecovery } from '../components/account/PasswordRecovery';
import { ProfileForm } from '../components/account/ProfileForm';
import { accountLink } from '../components/account/accountFields';
import { watchedPath } from '../data/catalogPages';
import type { UserProfile } from '../data/profile';
import { supabase } from '../data/supabase';

export function Account({ session, profile, avatarUrl }: { session: Session | null | undefined; profile: UserProfile; avatarUrl?: string }) {
  const mode = new URLSearchParams(window.location.search).get('modo');
  const recover = mode === 'recuperar';
  const register = mode === 'registro';
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');

  async function signOut() {
    if (!supabase || signingOut) return;
    setSigningOut(true);
    setError('');
    try {
      const result = await supabase.auth.signOut({ scope: 'local' });
      if (result.error) throw result.error;
    } catch {
      setError('No se pudo cerrar la sesión. Inténtalo de nuevo.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="rounded-3xl border border-highlight/25 bg-surface p-5 sm:p-8">
        <p className="text-xs font-bold tracking-widest text-highlight uppercase">Golden Popcorn</p>
        <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
          {recover ? 'Recuperar contraseña' : session ? 'Mi cuenta' : register ? 'Crear cuenta' : 'Iniciar sesión'}
        </h1>
        {!supabase ? <p className="mt-4 text-muted">Conecta el proyecto a Supabase para usar las cuentas.</p>
          : session === undefined ? <p role="status" className="mt-4 text-muted">Comprobando la sesión…</p>
          : recover ? <PasswordRecovery client={supabase} session={session} />
          : session ? (
            <>
              <p className="mt-3 wrap-anywhere text-muted">Sesión iniciada como <strong className="text-foreground">{session.user.email}</strong>.</p>
              <div className="mt-4 rounded-xl border border-highlight/20 px-4 py-2">
                <a className={`${accountLink} inline-flex min-h-11 items-center text-sm`} href={watchedPath}>Vistos</a>
                <p className="pb-2 text-sm text-muted">Consulta y puntúa las películas y series de tu historial.</p>
              </div>
              <ProfileForm key={session.user.id} client={supabase} userId={session.user.id} profile={profile} avatarUrl={avatarUrl} />
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-highlight/20 pt-4 text-sm">
                <a className={accountLink} href="/cuenta?modo=recuperar">Recuperar contraseña por correo</a>
                <button type="button" className={`${accountLink} min-h-11 disabled:opacity-60`} disabled={signingOut} onClick={() => void signOut()}>
                  {signingOut ? 'Cerrando sesión…' : 'Cerrar sesión'}
                </button>
              </div>
              {error && <p role="alert" className="mt-3 text-sm text-highlight">{error}</p>}
            </>
          ) : <AccountAccess client={supabase} register={register} />}
      </section>
    </main>
  );
}
