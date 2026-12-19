import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { maxProfileBioLength, maxProfileNameLength, prepareProfileAvatar, profileImageTypes, saveUserProfile, type UserProfile } from '../../data/profile';
import type { CatalogClient } from '../../data/supabaseCatalog';
import { accountButton, accountInput, accountLink } from './accountFields';
import { ProfileAvatar } from './ProfileAvatar';

type ProfileFormProps = { client: CatalogClient; userId: string; profile: UserProfile; avatarUrl?: string };

export function ProfileForm({ client, userId, profile, avatarUrl }: ProfileFormProps) {
  const [name, setName] = useState<string>();
  const [bio, setBio] = useState<string>();
  const [avatar, setAvatar] = useState<{ blob: Blob; url: string } | null>();
  const [phase, setPhase] = useState<'idle' | 'preparing' | 'saving'>('idle');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const previewUrl = avatar?.url;
  const displayName = name ?? profile.name;
  const biography = bio ?? profile.bio;
  const hasChanges = displayName.trim() !== profile.name || biography.trim() !== profile.bio || avatar !== undefined;

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  function clearFeedback() {
    setError('');
    setNotice('');
  }

  async function selectPhoto(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = '';
    if (!file || phase !== 'idle') return;
    clearFeedback();
    setPhase('preparing');
    try {
      const blob = await prepareProfileAvatar(file);
      if (input.isConnected) setAvatar({ blob, url: URL.createObjectURL(blob) });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'No se pudo preparar la foto.');
    } finally {
      setPhase('idle');
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase !== 'idle' || !hasChanges) return;
    clearFeedback();
    setPhase('saving');
    try {
      await saveUserProfile(client, userId, profile, displayName, biography, avatar === null ? null : avatar?.blob);
      setName(undefined);
      setBio(undefined);
      setAvatar(undefined);
      setNotice('Perfil guardado.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'No se pudo guardar el perfil.');
    } finally {
      setPhase('idle');
    }
  }

  return (
    <form aria-labelledby="account-profile" className="mt-6 border-t border-highlight/20 pt-5" onSubmit={(event) => void submit(event)}>
      <h2 id="account-profile" className="text-xl font-bold">Tu perfil</h2>
      <fieldset disabled={phase !== 'idle'} className="mt-4 grid min-w-0 gap-4 disabled:opacity-70">
        <legend className="sr-only">Editar perfil</legend>
        <div className="flex flex-wrap items-start gap-4">
          <ProfileAvatar url={avatar === undefined ? avatarUrl : previewUrl} name={displayName.trim()} className="size-20 text-2xl" />
          <div className="min-w-0 grow basis-48">
            <label htmlFor="profile-photo" className="text-sm font-semibold">Foto de perfil</label>
            <input id="profile-photo" type="file" accept={profileImageTypes.join(',')} aria-describedby="profile-photo-help" onChange={(event) => void selectPhoto(event)} className={`${accountInput} text-sm text-muted file:mr-2 file:font-semibold file:text-foreground`} />
            <p id="profile-photo-help" className="mt-1 text-xs text-muted">JPG, PNG o WebP, hasta 5 MB. La foto se recorta al centro.</p>
            {avatar !== undefined ? (
              <button type="button" className={`${accountLink} min-h-11 text-sm`} onClick={() => { clearFeedback(); setAvatar(undefined); }}>Cancelar cambio de foto</button>
            ) : profile.avatarPath && (
              <button type="button" className={`${accountLink} min-h-11 text-sm`} onClick={() => { clearFeedback(); setAvatar(null); }}>Quitar foto</button>
            )}
          </div>
        </div>
        <label className="text-sm font-semibold">
          Nombre visible
          <input className={accountInput} type="text" name="displayName" autoComplete="nickname" maxLength={maxProfileNameLength} value={displayName} onChange={(event) => { clearFeedback(); setName(event.currentTarget.value); }} />
        </label>
        <label className="text-sm font-semibold">
          Biografía (opcional)
          <textarea className={`${accountInput} resize-y`} name="bio" rows={3} maxLength={maxProfileBioLength} value={biography} onChange={(event) => { clearFeedback(); setBio(event.currentTarget.value); }} />
        </label>
        <button type="submit" className={`${accountButton} justify-self-start`} disabled={!hasChanges}>{phase === 'saving' ? 'Guardando…' : 'Guardar perfil'}</button>
      </fieldset>
      {error && <p role="alert" className="mt-3 text-sm text-highlight">{error}</p>}
      <p role="status" className="mt-3 text-sm font-medium text-highlight">{phase === 'preparing' ? 'Preparando foto…' : phase === 'saving' ? 'Guardando perfil…' : notice}</p>
    </form>
  );
}
