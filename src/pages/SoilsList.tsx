import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchSoils } from '../services/api';
import type { Soil, SoilFilters } from '../types';
import Breadcrumbs from '../components/Breadcrumbs';
import '../styles/main_page.css';

const DEFAULT_IMAGE = '/images/default-soil.jpg';

export default function SoilsList() {
  const [soils, setSoils] = useState<Soil[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<SoilFilters>({});
  const [nameFilter, setNameFilter] = useState('');
  const [resistanceMin, setResistanceMin] = useState<number | ''>('');
  const [resistanceMax, setResistanceMax] = useState<number | ''>('');

  const loadSoilsWithFilters = async (filterParams: SoilFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSoils(filterParams);
      setSoils(data);
    } catch (err) {
      setError('Не удалось загрузить список грунтов');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSoilsWithFilters(filters);
  }, []);

  const handleSearch = () => {
    const newFilters: SoilFilters = {};
    if (nameFilter.trim()) {
      newFilters.name = nameFilter.trim();
    }
    if (resistanceMin !== '') {
      newFilters.resistance_min = Number(resistanceMin);
    }
    if (resistanceMax !== '') {
      newFilters.resistance_max = Number(resistanceMax);
    }
    setFilters(newFilters);
    loadSoilsWithFilters(newFilters);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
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
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input"
            />
            <input
              type="number"
              placeholder="R от (кПа)"
              value={resistanceMin}
              onChange={(e) => setResistanceMin(e.target.value ? Number(e.target.value) : '')}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input"
              style={{ maxWidth: '180px' }}
              min="0"
            />
            <input
              type="number"
              placeholder="R до (кПа)"
              value={resistanceMax}
              onChange={(e) => setResistanceMax(e.target.value ? Number(e.target.value) : '')}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="search-input"
              style={{ maxWidth: '180px' }}
              min="0"
            />
          </div>
          <button onClick={handleSearch} className="search-button">
            Поиск
          </button>
        </div>
      </section>

      {loading && <div style={{ textAlign: 'center', padding: '2rem' }}>Загрузка...</div>}
      {error && <div style={{ color: 'red', padding: '1rem' }}>{error}</div>}

      {!loading && !error && (
        <div className="grid">
          {soils.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
              Грунты не найдены
            </div>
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

