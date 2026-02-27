import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchSoil } from '../services/api';
import type { Soil } from '../types';
import { assetPath } from '../utils/assets';
import '../styles/details.css';

export default function SoilDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [soil, setSoil] = useState<Soil | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (id) {
      loadSoil(Number(id));
    }
  }, [id]);

  useEffect(() => {
    // Автоплеер видео при загрузке
    if (videoRef.current && soil) {
      videoRef.current.play().catch(err => {
        console.log('Автоплеер заблокирован:', err);
      });
    }
  }, [soil]);

  const loadSoil = async (soilId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSoil(soilId);
      if (data) {
        setSoil(data);
      } else {
        setError('Грунт не найден');
        setTimeout(() => navigate('/'), 2000);
      }
    } catch (err) {
      setError('Не удалось загрузить информацию о грунте');
      console.error(err);
      setTimeout(() => navigate('/'), 2000);
    } finally {
      setLoading(false);
    }
  };

  const getVideoPath = () => {
    return assetPath('videos/soil.mp4');
  };

  if (loading) {
    return (
      <div className="details-container-vertical">
        <div className="loading-spinner">Загрузка...</div>
      </div>
    );
  }

  if (error || !soil) {
    return (
      <div className="details-container-vertical">
        <div className="error-message">{error || 'Грунт не найден'}</div>
      </div>
    );
  }

  return (
    <div className="details-container-vertical">
      <div className="video-wrapper">
        <video
          ref={videoRef}
          className="details-video"
          autoPlay
          loop
          muted
          playsInline
          onError={(e) => {
            console.log('Ошибка загрузки видео, используется placeholder');
            const target = e.target as HTMLVideoElement;
            target.style.display = 'none';
          }}
        >
          <source src={getVideoPath()} type="video/mp4" />
          Ваш браузер не поддерживает видео.
        </video>
        
        {/* Градиент снизу для читаемости текста */}
        <div className="video-gradient"></div>
      </div>

      <div className="details-content-vertical">
        <div className="details-header">
          <h1 className="details-title-vertical">{soil.name}</h1>
          <div className="resistance-badge">{soil.resistance_display}</div>
        </div>

        {soil.category && (
          <div className="category-tag">
            <span className="category-label">Категория:</span>
            <span className="category-value">{soil.category}</span>
          </div>
        )}

        <div className="description-vertical">
          <p className="description-text-vertical">
            {soil.description || 'Описание отсутствует'}
          </p>
        </div>
      </div>
    </div>
  );
}

