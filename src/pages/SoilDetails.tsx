import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectedSoilLoaded, selectedSoilLoadingStarted, soilsFailed } from '../store/soilsSlice';
import { manualApi } from '../shared/api/manual';
import { getErrorMessage } from '../store/utils';
import '../styles/details.css';

export default function SoilDetails() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selected: soil, selectedLoading, error } = useAppSelector((state) => state.soils);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (id) {
      const loadSoil = async () => {
        dispatch(selectedSoilLoadingStarted());
        try {
          const soilData = await manualApi.getSoil(Number(id));
          dispatch(selectedSoilLoaded(soilData));
        } catch (loadError) {
          dispatch(soilsFailed(getErrorMessage(loadError, 'Не удалось загрузить грунт')));
        }
      };
      void loadSoil();
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (videoRef.current && soil) {
      void videoRef.current.play().catch(() => undefined);
    }
  }, [soil]);

  if (selectedLoading) {
    return <LoadingBlock text="Загрузка услуги..." />;
  }

  if (error || !soil) {
    return (
      <div className="details-container-vertical">
        <div className="error-message">{error ?? 'Услуга не найдена'}</div>
      </div>
    );
  }

  return (
    <div className="details-container-vertical">
      <div className="video-wrapper">
        <video ref={videoRef} className="details-video" autoPlay loop muted playsInline>
          <source src="/videos/soil.mp4" type="video/mp4" />
        </video>
        <div className="video-gradient" />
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
          <p className="description-text-vertical">{soil.description || 'Описание отсутствует'}</p>
        </div>
      </div>
    </div>
  );
}
