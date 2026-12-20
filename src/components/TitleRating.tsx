import { useId, useState } from 'react';
import type { CatalogClient } from '../data/supabaseCatalog';
import { useTitleRating } from '../data/useTitleRating';

const stars = [1, 2, 3, 4, 5];
const buttonClass = 'min-h-11 rounded-lg border border-highlight/40 px-3 text-sm font-semibold text-highlight hover:border-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-50';

export function TitleRating({ client, titleId, initialScore }: { client: CatalogClient; titleId: string; initialScore: number | null }) {
  const radioName = useId();
  const { savedScore, isSaving, writeError, save } = useTitleRating(client, titleId, initialScore);
  const [draft, setDraft] = useState<number>();
  const [message, setMessage] = useState('');
  const selectedScore = draft ?? savedScore;

  async function submit(score: number | null) {
    setMessage('');
    if (!await save(score)) return;
    setDraft(undefined);
    setMessage(score === null ? 'Valoración retirada.' : 'Valoración guardada.');
  }

  return (
    <form className="mt-4 border-t border-highlight/20 pt-3" onSubmit={(event) => {
      event.preventDefault();
      if (selectedScore !== null && selectedScore !== savedScore) void submit(selectedScore);
    }}>
      <fieldset disabled={isSaving}>
        <legend className="text-sm font-semibold">Tu valoración <span className="font-normal text-muted">· {savedScore === null ? 'Sin puntuar' : `${savedScore} / 5`}</span></legend>
        <div className="mt-1 flex flex-wrap">
          {stars.map((score) => (
            <label key={score} className="relative">
              <input type="radio" name={radioName} value={score} checked={selectedScore === score} className="peer sr-only" onChange={() => {
                setDraft(score);
                setMessage('');
              }} />
              <span className="sr-only">{score} {score === 1 ? 'estrella' : 'estrellas'}</span>
              <span aria-hidden="true" className="grid size-11 cursor-pointer place-items-center rounded-lg text-2xl leading-none text-highlight hover:bg-highlight/10 peer-focus-visible:outline-2 peer-focus-visible:outline-highlight peer-disabled:cursor-default peer-disabled:opacity-60">
                {score <= (selectedScore ?? 0) ? '★' : '☆'}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
        <button type="submit" disabled={isSaving || selectedScore === null || selectedScore === savedScore} className={buttonClass}>
          Guardar valoración
        </button>
        {savedScore !== null && <button type="button" disabled={isSaving} className="min-h-11 rounded-sm text-sm font-semibold text-highlight underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60" onClick={() => void submit(null)}>Quitar valoración</button>}
      </div>
      <div role="status" className="text-sm text-muted">{(isSaving || message) && <p className="mt-2">{isSaving ? 'Actualizando…' : message}</p>}</div>
      {writeError && <p role="alert" className="mt-2 text-sm text-muted">{writeError}</p>}
    </form>
  );
}
