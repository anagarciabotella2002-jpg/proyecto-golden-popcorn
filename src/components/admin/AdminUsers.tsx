import { useEffect, useState } from 'react';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase, type AdminUserRow } from '../../data/supabase';

const pageSize = 25;
const dateFormat = new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium', timeStyle: 'short' });
const buttonClass = 'min-h-11 rounded-lg border border-highlight/50 px-3 text-sm font-bold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50';

export function AdminUsers({ className }: { className: string }) {
  const [rows, setRows] = useState<AdminUserRow[]>([]);
  const [page, setPage] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [removeError, setRemoveError] = useState('');
  const [notice, setNotice] = useState('');
  const [removingId, setRemovingId] = useState<string>();

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    const request = new AbortController();

    const loadUsers = async () => {
      try {
        const { data, error } = await client.rpc('list_admin_users', {
          page_offset: page * pageSize, page_size: pageSize + 1,
        }).abortSignal(request.signal);
        if (error) throw error;
        if (request.signal.aborted) return;
        if (page > 0 && !data?.length) {
          setPage(page - 1);
          return;
        }
        setRows(data ?? []);
      } catch {
        if (!request.signal.aborted) setLoadError('No se pudo cargar el registro de usuarios. Comprueba los permisos y vuelve a intentarlo.');
      }
      if (!request.signal.aborted) setLoading(false);
    };

    void loadUsers();
    return () => request.abort();
  }, [page, attempt]);

  function loadPage(nextPage = page) {
    setLoadError('');
    setLoading(true);
    setPage(nextPage);
    setAttempt((value) => value + 1);
  }

  async function removeUser(user: AdminUserRow) {
    if (!supabase || user.is_admin || removingId || loading) return;
    const label = user.email || user.profile_name || 'esta cuenta';
    if (!window.confirm(`¿Eliminar la cuenta «${label}» y sus datos de perfil, favoritos y vistos? Esta acción no se puede deshacer.`)) return;

    setRemovingId(user.user_id);
    setNotice('');
    setRemoveError('');
    try {
      const { data, error } = await supabase.functions.invoke<{ deleted: boolean }>('delete-account', { body: { userId: user.user_id } });
      if (error) throw error;
      if (!data?.deleted) throw new Error();
      setNotice(`Se eliminó la cuenta «${label}».`);
      loadPage();
    } catch (reason) {
      const status = reason instanceof FunctionsHttpError ? reason.context.status : undefined;
      setRemoveError(status === 401 || status === 403
        ? 'Tu sesión no tiene permiso para eliminar esta cuenta o la cuenta está protegida.'
        : 'No se pudo eliminar la cuenta. Actualiza el listado e inténtalo de nuevo.');
    } finally {
      setRemovingId(undefined);
    }
  }

  const busy = loading || Boolean(removingId);

  return (
    <section aria-labelledby="admin-users" className={className}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="admin-users" className="text-xl font-bold sm:text-2xl">Usuarios</h2>
          <p className="mt-1 text-sm text-muted">Consulta las cuentas registradas y su último acceso con sesión iniciada.</p>
        </div>
        {supabase && <button type="button" className={buttonClass} disabled={busy} onClick={() => loadPage(0)}>Actualizar</button>}
      </div>

      {notice && <p role="status" className="mt-4 text-sm text-highlight">{notice}</p>}
      {removeError && <p role="alert" className="mt-4 text-sm text-highlight">{removeError}</p>}
      {!supabase ? <p className="mt-4 text-sm text-muted">El registro de usuarios requiere Supabase.</p> : loading ? (
        <p role="status" className="mt-4 text-sm text-muted">Cargando usuarios…</p>
      ) : loadError ? <p role="alert" className="mt-4 text-sm text-highlight">{loadError}</p>
        : !rows.length ? <p className="mt-4 text-sm text-muted">Aún no hay cuentas registradas.</p> : (
          <>
            <div className="mt-4 overflow-x-auto rounded-lg border border-muted/20 focus-visible:outline-2 focus-visible:outline-highlight" tabIndex={0} role="region" aria-label="Registro de usuarios">
              <table className="w-full text-left text-sm">
                <thead className="bg-canvas text-muted">
                  <tr>
                    <th scope="col" className="p-3">Cuenta</th>
                    <th scope="col" className="p-3">Alta</th>
                    <th scope="col" className="p-3">Último acceso</th>
                    <th scope="col" className="p-3">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-muted/20">
                  {rows.slice(0, pageSize).map((user) => (
                    <tr key={user.user_id}>
                      <th scope="row" className="min-w-36 p-3 font-semibold">
                        {user.profile_name && <span className="block break-all">{user.profile_name}</span>}
                        <span className="block break-all text-muted">{user.email || 'Sin correo'}</span>
                      </th>
                      <td className="min-w-28 p-3"><time dateTime={user.registered_at}>{dateFormat.format(new Date(user.registered_at))}</time></td>
                      <td className="min-w-32 p-3">{user.last_access_at
                        ? <time dateTime={user.last_access_at}>{dateFormat.format(new Date(user.last_access_at))}</time>
                        : <span className="text-muted">Sin acceso registrado</span>}</td>
                      <td className="p-3">{user.is_admin ? <span className="text-muted">Administración</span> : (
                        <button type="button" className={buttonClass} disabled={busy} onClick={() => void removeUser(user)}
                          aria-label={`Eliminar cuenta de ${user.email || user.profile_name || user.user_id}`}>
                          {removingId === user.user_id ? 'Eliminando…' : 'Eliminar'}
                        </button>
                      )}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {(page > 0 || rows.length > pageSize) && (
              <div className="mt-4 flex flex-wrap items-center gap-3" aria-label="Paginación del registro">
                <button type="button" className={buttonClass} disabled={busy || page === 0} onClick={() => loadPage(page - 1)}>Anterior</button>
                <span className="text-sm text-muted">Página {page + 1}</span>
                <button type="button" className={buttonClass} disabled={busy || rows.length <= pageSize} onClick={() => loadPage(page + 1)}>Siguiente</button>
              </div>
            )}
          </>
        )}
    </section>
  );
}
