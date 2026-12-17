import { useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { CatalogClient } from '../../data/supabaseCatalog';
import { accountButton, accountInput, accountLink } from './accountFields';
import { ChangePasswordForm } from './ChangePasswordForm';

export function PasswordRecovery({ client, session }: { client: CatalogClient; session: Session | null | undefined }) {
  const [email, setEmail] = useState('');
  const [verifiedUserId, setVerifiedUserId] = useState('');
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const address = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    setError('');
    setBusy(true);
    try {
      const { error: sendError } = await client.auth.resetPasswordForEmail(address);
      if (sendError) throw sendError;
      setEmail(address);
    } catch {
      setError('No se pudo enviar el código. Espera un momento y vuelve a intentarlo.');
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const token = String(new FormData(event.currentTarget).get('code') ?? '').trim();
    setError('');
    setBusy(true);
    try {
      const { data, error: verifyError } = await client.auth.verifyOtp({ email, token, type: 'recovery' });
      if (verifyError || !data.session) throw verifyError ?? new Error('No se obtuvo una sesión de recuperación.');
      setVerifiedUserId(data.session.user.id);
    } catch {
      setError('El código es incorrecto o ha caducado. Revísalo o solicita otro.');
    } finally {
      setBusy(false);
    }
  }

  if (completed) {
    return <p role="status" className="mt-5 text-muted">Contraseña actualizada. <a className={accountLink} href="/cuenta">Ir a mi cuenta</a></p>;
  }

  if (verifiedUserId && session?.user.id === verifiedUserId) {
    return <ChangePasswordForm client={client} onChanged={() => setCompleted(true)} />;
  }

  return (
    <>
      {email ? (
        <form className="mt-5 grid gap-4" onSubmit={verifyCode}>
          <p role="status" className="text-sm text-muted">Si existe una cuenta con ese correo, recibirás un código en <strong className="wrap-anywhere">{email}</strong>.</p>
          <label className="text-sm font-semibold">
            Código de recuperación
            <input className={accountInput} name="code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" maxLength={10} required />
          </label>
          <button className={accountButton} disabled={busy}>{busy ? 'Verificando…' : 'Verificar código'}</button>
          <a className={`${accountLink} text-sm`} href="/cuenta?modo=recuperar">Solicitar otro código</a>
        </form>
      ) : (
        <form className="mt-5 grid gap-4" onSubmit={sendCode}>
          <label className="text-sm font-semibold">
            Correo electrónico
            <input className={accountInput} name="email" type="email" autoComplete="username" required />
          </label>
          <button className={accountButton} disabled={busy}>{busy ? 'Enviando…' : 'Enviar código de recuperación'}</button>
        </form>
      )}
      {error && <p role="alert" className="mt-4 text-sm text-highlight">{error}</p>}
      <a className={`${accountLink} mt-5 inline-block text-sm`} href="/cuenta">Volver a mi cuenta</a>
    </>
  );
}
