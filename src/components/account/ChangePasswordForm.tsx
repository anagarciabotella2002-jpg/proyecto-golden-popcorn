import { useState, type FormEvent } from 'react';
import type { CatalogClient } from '../../data/supabaseCatalog';
import { accountButton, accountInput, minimumPasswordLength } from './accountFields';

type ChangePasswordFormProps = { client: CatalogClient; currentEmail?: string; onChanged?: () => void };

export function ChangePasswordForm({ client, currentEmail, onChanged }: ChangePasswordFormProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const password = String(fields.get('password') ?? '');
    const current = String(fields.get('current') ?? '');
    setError('');
    setSaved(false);
    if (password.length < minimumPasswordLength || password !== fields.get('confirmation')) {
      setError(`Escribe la misma contraseña en ambos campos, con al menos ${minimumPasswordLength} caracteres.`);
      return;
    }

    setBusy(true);
    try {
      if (currentEmail) {
        // Renueva la sesión con la contraseña actual antes de cambiarla.
        const { error: signInError } = await client.auth.signInWithPassword({ email: currentEmail, password: current });
        if (signInError) {
          setError('No pudimos verificar tu contraseña actual. Compruébala e inténtalo de nuevo.');
          return;
        }
      }
      const { error: updateError } = await client.auth.updateUser(currentEmail ? { password, current_password: current } : { password });
      if (updateError) {
        if (updateError.code === 'same_password') setError('Elige una contraseña distinta de la anterior.');
        else if (updateError.code === 'weak_password') setError('Elige una contraseña más fuerte.');
        else setError('No se pudo cambiar la contraseña. Si ha caducado la sesión, solicita otro código o vuelve a iniciar sesión.');
        return;
      }
      form.reset();
      setSaved(true);
      onChanged?.();
    } catch {
      setError('No se pudo cambiar la contraseña. Comprueba tu conexión e inténtalo de nuevo.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="mt-5 grid gap-4" onSubmit={submit}>
      {currentEmail && (
        <label className="text-sm font-semibold">
          Contraseña actual
          <input className={accountInput} name="current" type="password" autoComplete="current-password" required />
        </label>
      )}
      <label className="text-sm font-semibold">
        Nueva contraseña (al menos {minimumPasswordLength} caracteres)
        <input className={accountInput} name="password" type="password" autoComplete="new-password" minLength={minimumPasswordLength} required />
      </label>
      <label className="text-sm font-semibold">
        Repite la nueva contraseña
        <input className={accountInput} name="confirmation" type="password" autoComplete="new-password" required />
      </label>
      <button className={accountButton} disabled={busy}>{busy ? 'Guardando…' : 'Cambiar contraseña'}</button>
      {error && <p role="alert" className="text-sm text-highlight">{error}</p>}
      {saved && <p role="status" className="text-sm text-muted">Contraseña actualizada.</p>}
    </form>
  );
}
