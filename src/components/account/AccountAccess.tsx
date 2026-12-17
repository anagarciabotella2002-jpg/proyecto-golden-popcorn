import { useState, type FormEvent } from 'react';
import type { CatalogClient } from '../../data/supabaseCatalog';
import { accountButton, accountInput, accountLink, minimumPasswordLength } from './accountFields';

export function AccountAccess({ client, register }: { client: CatalogClient; register: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const email = String(fields.get('email') ?? '').trim();
    const password = String(fields.get('password') ?? '');
    setError('');
    setNotice('');
    if (register && password !== fields.get('confirmation')) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setBusy(true);

    try {
      const { error: authError } = register
        ? await client.auth.signUp({ email, password, options: { emailRedirectTo: new URL('/cuenta', window.location.origin).href } })
        : await client.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      if (register) {
        form.reset();
        setNotice('Revisa tu bandeja de entrada para confirmar el registro. Si el correo ya está registrado, inicia sesión o recupera tu contraseña.');
      }
    } catch (reason) {
      const code = typeof reason === 'object' && reason && 'code' in reason ? reason.code : undefined;
      if (code === 'email_not_confirmed') setError('Confirma tu correo antes de iniciar sesión. Revisa también la carpeta de spam.');
      else if (code === 'weak_password') setError('Elige una contraseña más fuerte.');
      else setError(register ? 'No se pudo completar el registro. Revisa los datos e inténtalo más tarde.' : 'No se pudo iniciar sesión. Revisa el correo y la contraseña.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form className="mt-6 grid gap-4" onSubmit={submit}>
        <label className="text-sm font-semibold">
          Correo electrónico
          <input className={accountInput} name="email" type="email" autoComplete="username" required />
        </label>
        <label className="text-sm font-semibold">
          Contraseña{register ? ` (al menos ${minimumPasswordLength} caracteres)` : ''}
          <input className={accountInput} name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={register ? minimumPasswordLength : undefined} required />
        </label>
        {register && (
          <label className="text-sm font-semibold">
            Repite la contraseña
            <input className={accountInput} name="confirmation" type="password" autoComplete="new-password" required />
          </label>
        )}
        <button className={accountButton} disabled={busy}>{busy ? 'Un momento…' : register ? 'Crear cuenta' : 'Iniciar sesión'}</button>
      </form>
      {error && <p role="alert" className="mt-4 text-sm text-highlight">{error}</p>}
      {notice && <p role="status" className="mt-4 text-sm text-muted">{notice}</p>}
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <a className={accountLink} href={register ? '/cuenta' : '/cuenta?modo=registro'}>{register ? 'Ya tengo una cuenta' : 'Crear una cuenta'}</a>
        {!register && <a className={accountLink} href="/cuenta?modo=recuperar">¿Olvidaste tu contraseña?</a>}
      </div>
    </>
  );
}
