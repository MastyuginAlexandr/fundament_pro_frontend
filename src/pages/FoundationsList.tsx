import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import { completeFoundationThunk, fetchFoundationListThunk, setFoundationFilters } from '../store/foundationsSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import '../styles/lab7.css';

const toDate = (value?: string): string => {
  if (!value) {
    return '';
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  return value.slice(0, 10);
};

export default function FoundationsList() {
  const dispatch = useAppDispatch();
  const { list, listLoading, actionLoading, error, filters } = useAppSelector((state) => state.foundations);
  const { user } = useAppSelector((state) => state.auth);
  const isModerator = Boolean(user?.is_staff);

  const [formedAtFrom, setFormedAtFrom] = useState(toDate(filters.formedAtFrom));
  const [formedAtTo, setFormedAtTo] = useState(toDate(filters.formedAtTo));
  const [statusFilter, setStatusFilter] = useState(filters.status ?? '');
  const [creatorFilter, setCreatorFilter] = useState('');
  const [pendingAsyncIds, setPendingAsyncIds] = useState<number[]>([]);

  const applyFilters = () => {
    const nextFilters = {
      formedAtFrom: formedAtFrom || undefined,
      formedAtTo: formedAtTo || undefined,
      status: (statusFilter || undefined) as typeof filters.status,
    };
    dispatch(setFoundationFilters(nextFilters));
    void dispatch(fetchFoundationListThunk(nextFilters));
  };

  useEffect(() => {
    applyFilters();
    const interval = setInterval(() => {
      const nextFilters = {
        formedAtFrom: formedAtFrom || undefined,
        formedAtTo: formedAtTo || undefined,
        status: (statusFilter || undefined) as typeof filters.status,
      };
      void dispatch(fetchFoundationListThunk(nextFilters));
    }, 5000);
    return () => clearInterval(interval);
  }, [dispatch, formedAtFrom, formedAtTo, statusFilter]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    applyFilters();
  };

  const filteredList = useMemo(() => {
    if (!creatorFilter.trim()) {
      return list;
    }
    const normalized = creatorFilter.trim().toLowerCase();
    return list.filter((item) => (item.creator_username ?? '').toLowerCase().includes(normalized));
  }, [list, creatorFilter]);

  useEffect(() => {
    if (pendingAsyncIds.length === 0) {
      return;
    }
    const stillPending = pendingAsyncIds.filter((id) => {
      const item = list.find((foundation) => foundation.id === id);
      if (!item) {
        return true;
      }
      return item.piles_count == null;
    });
    if (stillPending.length !== pendingAsyncIds.length) {
      setPendingAsyncIds(stillPending);
    }
  }, [list, pendingAsyncIds]);

  const onModerationAction = async (foundationId: number, action: 'complete' | 'reject') => {
    if (action === 'complete') {
      setPendingAsyncIds((prev) => (prev.includes(foundationId) ? prev : [...prev, foundationId]));
    }
    const result = await dispatch(completeFoundationThunk({ id: foundationId, action }));
    if (completeFoundationThunk.fulfilled.match(result)) {
      applyFilters();
    } else if (action === 'complete') {
      setPendingAsyncIds((prev) => prev.filter((id) => id !== foundationId));
    }
  };

  return (
    <main className="foundation-list-page">
      <h1>{isModerator ? 'Список заявок (модератор)' : 'Список фундаментов пользователя'}</h1>
      <form className="date-filter" onSubmit={onSubmit}>
        <label>
          Дата формирования с
          <input type="date" value={formedAtFrom} onChange={(e) => setFormedAtFrom(e.target.value)} />
        </label>
        <label>
          Дата формирования по
          <input type="date" value={formedAtTo} onChange={(e) => setFormedAtTo(e.target.value)} />
        </label>
        <label>
          Статус
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Все</option>
            <option value="черновик">черновик</option>
            <option value="сформирован">сформирован</option>
            <option value="завершён">завершён</option>
            <option value="отклонён">отклонён</option>
          </select>
        </label>
        <label>
          Создатель
          <input value={creatorFilter} onChange={(e) => setCreatorFilter(e.target.value)} placeholder="username" />
        </label>
        <button type="submit">Применить</button>
      </form>
      {listLoading && <LoadingBlock text="Загрузка фундаментов..." />}
      {error && <p className="message-error">{error}</p>}
      {!listLoading && (
        <div className="table-wrap">
          <table className="foundation-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Создатель</th>
                <th>Статус</th>
                <th>Создана</th>
                <th>Сформирована</th>
                <th>Сваи</th>
                <th>Действие</th>
                {isModerator && <th>Модерация</th>}
              </tr>
            </thead>
            <tbody>
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={isModerator ? 8 : 7}>Заявки не найдены</td>
                </tr>
              ) : (
                filteredList.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.creator_username || '-'}</td>
                    <td>{item.status}</td>
                    <td>{item.created_at_display || '-'}</td>
                    <td>{item.formed_at_display || '-'}</td>
                    <td>
                      {pendingAsyncIds.includes(item.id) ? (
                        <span className="inline-spinner inline-spinner-sm" />
                      ) : (
                        item.piles_count ?? '-'
                      )}
                    </td>
                    <td>
                      <Link to={`/foundations/${item.id}`}>Открыть</Link>
                    </td>
                    {isModerator && (
                      <td>
                        <div className="moderation-actions">
                          <button
                            type="button"
                            disabled={actionLoading || String(item.status) !== 'сформирован'}
                            onClick={() => onModerationAction(item.id, 'complete')}
                          >
                            Завершить
                          </button>
                          <button
                            type="button"
                            disabled={actionLoading || String(item.status) !== 'сформирован'}
                            onClick={() => onModerationAction(item.id, 'reject')}
                          >
                            Отклонить
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
