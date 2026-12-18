import { useState, type FormEvent } from 'react';
import type { CatalogClient } from '../../data/supabaseCatalog';
import { accountButton, accountInput, minimumPasswordLength } from './accountFields';

type ChangePasswordFormProps = { client: CatalogClient; onChanged: () => void };

export function ChangePasswordForm({ client, onChanged }: ChangePasswordFormProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const password = String(fields.get('password') ?? '');
    setError('');
    if (password.length < minimumPasswordLength || password !== fields.get('confirmation')) {
      setError(`Escribe la misma contraseña en ambos campos, con al menos ${minimumPasswordLength} caracteres.`);
      return;
    }

    setBusy(true);
    try {
      const { error: updateError } = await client.auth.updateUser({ password });
      if (updateError) {
        if (updateError.code === 'same_password') setError('Elige una contraseña distinta de la anterior.');
        else if (updateError.code === 'weak_password') setError('Elige una contraseña más fuerte.');
        else setError('No se pudo cambiar la contraseña. Si ha caducado la sesión de recuperación, solicita otro código.');
        return;
      }
      onChanged();
    } catch {
      setError('No se pudo cambiar la contraseña. Comprueba tu conexión e inténtalo de nuevo.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="mt-5 grid gap-4" onSubmit={submit}>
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
    </form>
  );
}
