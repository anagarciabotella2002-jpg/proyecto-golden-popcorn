import { useId, useState } from 'react';
import type { CatalogClient } from '../data/supabaseCatalog';
import { useTitleRating } from '../data/useTitleRating';

const stars = [1, 2, 3, 4, 5];
const averageFormat = new Intl.NumberFormat('es', { maximumFractionDigits: 1 });
const countFormat = new Intl.NumberFormat('es');
const linkClass = 'inline-flex min-h-11 items-center rounded-sm font-semibold text-highlight underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60';

export function TitleRating({ client, titleId, signedIn }: { client: CatalogClient; titleId: string; signedIn: boolean }) {
  const headingId = useId();
  const radioName = useId();
  const { state, isSaving, writeError, retry, save } = useTitleRating(client, titleId);
  const [draft, setDraft] = useState<number>();
  const [message, setMessage] = useState('');
  const summary = state.status === 'ready' ? state.summary : undefined;
  const savedScore = summary?.user_score ?? null;
  const selectedScore = draft ?? savedScore;

  async function submit(score: number | null) {
    setMessage('');
    if (!await save(score)) return;
    setDraft(undefined);
    setMessage(score === null ? 'Valoración retirada.' : 'Valoración guardada.');
  }

  return (
    <section aria-labelledby={headingId} className="mt-5 max-w-lg rounded-xl border border-highlight/20 bg-surface/50 px-4 py-3 text-sm">
      <h2 id={headingId} className="font-bold">Valoración de la comunidad</h2>
      {state.status === 'loading' && <p role="status" className="mt-1 text-muted">Cargando valoraciones…</p>}
      {state.status === 'error' && (
        <>
          <p role="alert" className="mt-1 text-muted">{state.unavailable ? 'Las valoraciones aún no están disponibles.' : 'No se pudieron cargar las valoraciones.'}</p>
          {!state.unavailable && <button type="button" className={linkClass} onClick={retry}>Reintentar</button>}
        </>
      )}
      {summary && (
        <>
          <p className="mt-1 text-muted" aria-live="polite">
            {summary.average_score === null ? 'Todavía no hay valoraciones.' : (
              <><strong className="text-highlight">{averageFormat.format(summary.average_score)} / 5</strong>{' · '}{countFormat.format(summary.vote_count)} {summary.vote_count === 1 ? 'voto' : 'votos'}</>
            )}
          </p>
          {signedIn ? (
            <form className="mt-3 border-t border-highlight/20 pt-3" onSubmit={(event) => {
              event.preventDefault();
              if (selectedScore !== null && selectedScore !== savedScore) void submit(selectedScore);
            }}>
              <fieldset disabled={isSaving}>
                <legend className="font-semibold">Tu valoración</legend>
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
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                <button type="submit" disabled={isSaving || selectedScore === null || selectedScore === savedScore} className="min-h-11 rounded-lg border border-highlight/40 px-3 font-semibold text-highlight hover:border-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-50">
                  Guardar valoración
                </button>
                {savedScore !== null && <button type="button" disabled={isSaving} className={linkClass} onClick={() => void submit(null)}>Quitar valoración</button>}
              </div>
              <div role="status" className="text-muted">{(isSaving || message) && <p className="mt-2">{isSaving ? 'Actualizando…' : message}</p>}</div>
              {writeError && <p role="alert" className="mt-2 text-muted">{writeError}</p>}
            </form>
          ) : <a className={linkClass} href="/cuenta">Inicia sesión para puntuar</a>}
        </>
      )}
    </section>
  );
}
