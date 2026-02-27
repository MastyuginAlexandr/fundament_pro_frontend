import { useEffect, useState, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { fetchSoils } from '../services/api';
import type { Soil } from '../types';
import Breadcrumbs from '../components/Breadcrumbs';
import {
  applyFilters,
  resetFilters,
  setNameInput,
  setResistanceMaxInput,
  setResistanceMinInput,
} from '../store/soilFiltersSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { assetPath } from '../utils/assets';
import '../styles/main_page.css';

const DEFAULT_IMAGE = assetPath('images/default-soil.jpg');

export default function SoilsList() {
  const [soils, setSoils] = useState<Soil[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.soilFilters);

  const loadSoilsWithFilters = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchSoils(filters.applied);
      setSoils(data);
    } catch (err) {
      setError('Не удалось загрузить список грунтов');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSoilsWithFilters();
  }, [filters.applied]);

  const handleSearch = () => {
    dispatch(applyFilters());
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = DEFAULT_IMAGE;
  };

  return (
    <main className="main-content">
      <Breadcrumbs
        items={[
          { label: 'Главная', path: '/' },
          { label: 'Список грунтов' }
        ]}
      />
      <section className="services-section">
        <h2 className="services-title">
          Услуги по расчёту свайных фундаментов для типов грунта
        </h2>

        <div className="search-container">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Поиск по типу грунта..."
              value={filters.nameInput}
              onChange={(e) => dispatch(setNameInput(e.target.value))}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input"
            />
            <input
              type="number"
              placeholder="R от (кПа)"
              value={filters.resistanceMinInput}
              onChange={(e) => dispatch(setResistanceMinInput(e.target.value))}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input search-input-small"
              min="0"
            />
            <input
              type="number"
              placeholder="R до (кПа)"
              value={filters.resistanceMaxInput}
              onChange={(e) => dispatch(setResistanceMaxInput(e.target.value))}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input search-input-small"
              min="0"
            />
          </div>
          <button onClick={handleSearch} className="search-button" type="button">
            Поиск
          </button>
          <button onClick={handleReset} className="search-button search-button-secondary" type="button">
            Сброс
          </button>
        </div>
      </section>

      {loading && <div className="status-message">Загрузка...</div>}
      {error && <div className="status-message status-message-error">{error}</div>}

      {!loading && !error && (
        <div className="grid">
          {soils.length === 0 ? (
            <div className="status-message">Грунты не найдены</div>
          ) : (
            soils.map((soil) => (
              <div key={soil.id} className="soil-card-wrapper">
                <Link to={`/soils/${soil.id}`} className="soil-card">
                  <div className="soil-card-image">
                    <img
                      src={soil.image_url || DEFAULT_IMAGE}
                      alt={soil.name}
                      onError={handleImageError}
                    />
                  </div>
                  <div className="soil-card-content">
                    <h3 className="soil-card-title">{soil.name}</h3>
                    <p className="soil-card-resistance">{soil.resistance_display}</p>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      )}
    </main>
  );
}
