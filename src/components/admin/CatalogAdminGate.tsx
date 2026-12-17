import type { ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { accountLink } from '../account/accountFields';

export function isCatalogAdmin(session: Session | null | undefined) {
  return session?.user.app_metadata.catalog_admin === true;
}

export function CatalogAdminGate({ session, children }: { session: Session | null | undefined; children: ReactNode }) {
  if (isCatalogAdmin(session)) return children;

  return (
    <main className="mx-auto max-w-xl px-4 py-8 sm:px-6">
      <h1 className="font-serif text-3xl font-bold">Acceso a administración</h1>
      {session === undefined ? <p role="status" className="mt-4 text-muted">Comprobando la sesión…</p> : session ? (
        <p className="mt-4 text-muted">Esta cuenta no tiene permisos de administración. <a className={accountLink} href="/">Volver a Inicio</a>.</p>
      ) : (
        <p className="mt-4 text-muted"><a className={accountLink} href="/cuenta">Inicia sesión</a> con una cuenta de administración para acceder.</p>
      )}
    </main>
  );
}
