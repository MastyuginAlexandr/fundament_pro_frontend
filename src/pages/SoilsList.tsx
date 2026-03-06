import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import LoadingBlock from '../components/LoadingBlock';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addSoilToDraftThunk, fetchCartThunk } from '../store/foundationsSlice';
import { setFilters, soilsFailed, soilsLoaded, soilsLoadingStarted } from '../store/soilsSlice';
import { manualApi } from '../shared/api/manual';
import { getErrorMessage } from '../store/utils';
import '../styles/main_page.css';

const DEFAULT_IMAGE = '/images/default-soil.jpg';

export default function SoilsList() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, loading, error, filters } = useAppSelector((state) => state.soils);
  const {
    actionLoading,
    cartFoundationId,
    cartItemsCount,
    success: foundationSuccess,
    error: foundationError,
  } = useAppSelector((state) => state.foundations);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [nameFilter, setNameFilter] = useState(filters.name ?? '');
  const [resistanceMin, setResistanceMin] = useState<string>(filters.resistanceMin?.toString() ?? '');
  const [resistanceMax, setResistanceMax] = useState<string>(filters.resistanceMax?.toString() ?? '');

  const loadSoils = async (nextFilters = filters) => {
    dispatch(soilsLoadingStarted());
    try {
      const data = await manualApi.getSoils(nextFilters);
      dispatch(soilsLoaded(data));
    } catch (loadError) {
      dispatch(soilsFailed(getErrorMessage(loadError, 'Не удалось загрузить грунты')));
    }
  };

  useEffect(() => {
    void loadSoils(filters);
    void dispatch(fetchCartThunk());
  }, [dispatch]);

  const canOpenDraft = useMemo(() => Boolean(cartFoundationId), [cartFoundationId]);

  const handleSearch = () => {
    const nextFilters = {
      name: nameFilter.trim() || undefined,
      resistanceMin: resistanceMin ? Number(resistanceMin) : undefined,
      resistanceMax: resistanceMax ? Number(resistanceMax) : undefined,
    };
    dispatch(setFilters(nextFilters));
    void loadSoils(nextFilters);
  };

  const handleAddToDraft = async (soilId: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const action = await dispatch(addSoilToDraftThunk(soilId));
    if (addSoilToDraftThunk.fulfilled.match(action)) {
      dispatch(fetchCartThunk());
    }
  };

  return (
    <main className="main-content">
      <Breadcrumbs items={[{ label: 'Главная', path: '/' }, { label: 'Грунты' }]} />
      <section className="services-section">
        <h2 className="services-title">Типы грунтов для расчета свайных фундаментов</h2>
        <div className="search-container">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Поиск услуги..."
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input"
            />
            <input
              type="number"
              placeholder="R от"
              value={resistanceMin}
              onChange={(e) => setResistanceMin(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input search-input-range"
              min="0"
            />
            <input
              type="number"
              placeholder="R до"
              value={resistanceMax}
              onChange={(e) => setResistanceMax(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input search-input-range"
              min="0"
            />
          </div>
          <button onClick={handleSearch} className="search-button">
            Поиск
          </button>
          <button
            className={`draft-cart-button ${canOpenDraft ? 'draft-cart-button-active' : 'draft-cart-button-disabled'}`}
            onClick={() => canOpenDraft && navigate(`/foundations/${cartFoundationId}`)}
            disabled={!canOpenDraft}
            type="button"
            title={canOpenDraft ? `Открыть черновик #${cartFoundationId}` : 'Черновик отсутствует'}
          >
            <span className="draft-cart-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 4h2l1.5 9h10L19 7H7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="19" r="1.5" fill="currentColor" />
                <circle cx="17" cy="19" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="draft-cart-badge">{cartItemsCount}</span>
          </button>
        </div>
        {(foundationSuccess || foundationError) && (
          <p className={foundationError ? 'message-error' : 'message-success'}>
            {foundationError ?? foundationSuccess}
          </p>
        )}
      </section>

      {loading && <LoadingBlock text="Загрузка услуг..." />}
      {error && <p className="message-error">{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {items.length === 0 ? (
            <div className="empty-block">Услуги не найдены</div>
          ) : (
            items.map((soil) => (
              <div key={soil.id} className="soil-card-wrapper">
                <Link to={`/soils/${soil.id}`} className="soil-card">
                  <div className="soil-card-image">
                    <img
                      src={soil.image_url || DEFAULT_IMAGE}
                      alt={soil.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_IMAGE;
                      }}
                    />
                  </div>
                  <div className="soil-card-content">
                    <h3 className="soil-card-title">{soil.name}</h3>
                    <p className="soil-card-resistance">{soil.resistance_display}</p>
                  </div>
                </Link>
                <button
                  type="button"
                  className="add-to-foundation-btn"
                  onClick={() => handleAddToDraft(soil.id)}
                  disabled={actionLoading}
                >
                  {actionLoading ? 'Добавление...' : 'Добавить в заявку'}
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </main>
  );
}
