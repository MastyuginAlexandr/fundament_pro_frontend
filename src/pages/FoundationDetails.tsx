import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import {
  clearFoundationMessages,
  deleteFoundationThunk,
  fetchFoundationByIdThunk,
  formFoundationThunk,
  removeFoundationSoilByIdThunk,
  removeFoundationSoilThunk,
  updateFoundationSoilByIdPatchThunk,
  updateFoundationPutThunk,
  updateFoundationSoilPutThunk,
} from '../store/foundationsSlice';
import { manualApi } from '../shared/api/manual';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import '../styles/foundation_page.css';

const DEFAULT_IMAGE = '/images/default-soil.jpg';

export default function FoundationDetails() {
  const { id } = useParams<{ id: string }>();
  const foundationId = Number(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { current, currentLoading, actionLoading, error, success } = useAppSelector((state) => state.foundations);
  const [requiredLoad, setRequiredLoad] = useState('');
  const [depths, setDepths] = useState<Record<string, string>>({});
  const [soilIdByName, setSoilIdByName] = useState<Record<string, number>>({});
  const [validationError, setValidationError] = useState<string | null>(null);
  const services = Array.isArray(current?.services) ? current.services : [];
  const isDraft = useMemo(() => current?.status === 'черновик', [current?.status]);

  const getRelationId = (service: (typeof services)[number]): number | undefined => {
    const raw = (service as unknown as { id?: number }).id;
    return typeof raw === 'number' ? raw : undefined;
  };

  const getSoilId = (service: (typeof services)[number]): number | undefined => {
    return typeof service.soil === 'number' ? service.soil : undefined;
  };

  const getRowKey = (service: (typeof services)[number], index: number): string => {
    const relationId = getRelationId(service);
    if (relationId !== undefined) {
      return `rel-${relationId}`;
    }
    const soilId = getSoilId(service);
    if (soilId !== undefined) {
      return `soil-${soilId}`;
    }
    return `name-${service.soil_name}-${index}`;
  };

  useEffect(() => {
    if (!Number.isNaN(foundationId)) {
      void dispatch(fetchFoundationByIdThunk(foundationId));
    }
    return () => {
      dispatch(clearFoundationMessages());
    };
  }, [dispatch, foundationId]);

  useEffect(() => {
    let mounted = true;
    const loadSoils = async () => {
      try {
        const soils = await manualApi.getSoils();
        if (!mounted) {
          return;
        }
        const next: Record<string, number> = {};
        soils.forEach((soil) => {
          next[soil.name] = soil.id;
        });
        setSoilIdByName(next);
      } catch {
        if (mounted) {
          setSoilIdByName({});
        }
      }
    };
    void loadSoils();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!current) {
      return;
    }
    setRequiredLoad(current.required_load ?? '');
    const nextDepths: Record<string, string> = {};
    services.forEach((service, index) => {
      nextDepths[getRowKey(service, index)] = service.depth ?? '';
    });
    setDepths(nextDepths);
  }, [current, services]);

  const refresh = async () => {
    if (!Number.isNaN(foundationId)) {
      await dispatch(fetchFoundationByIdThunk(foundationId));
    }
  };

  const onDeleteDraft = async () => {
    const action = await dispatch(deleteFoundationThunk(foundationId));
    if (deleteFoundationThunk.fulfilled.match(action)) {
      navigate('/soils');
    }
  };

  const saveFoundation = async (): Promise<boolean> => {
    setValidationError(null);
    const action = await dispatch(updateFoundationPutThunk({ id: foundationId, requiredLoad }));
    return updateFoundationPutThunk.fulfilled.match(action);
  };

  const saveServicesDepths = async (): Promise<boolean> => {
    for (let index = 0; index < services.length; index += 1) {
      const service = services[index];
      const relationId = getRelationId(service);
      const soilId = getSoilId(service) ?? soilIdByName[service.soil_name];
      const depth = depths[getRowKey(service, index)] ?? service.depth ?? '';

      if (relationId !== undefined) {
        const action = await dispatch(updateFoundationSoilByIdPatchThunk({ relationId, depth }));
        if (!updateFoundationSoilByIdPatchThunk.fulfilled.match(action)) {
          return false;
        }
        continue;
      }

      if (soilId !== undefined) {
        const action = await dispatch(updateFoundationSoilPutThunk({ foundationId, soilId, depth }));
        if (!updateFoundationSoilPutThunk.fulfilled.match(action)) {
          return false;
        }
        continue;
      }

      setValidationError('Не удалось определить идентификатор грунта в фундаменте для сохранения.');
      return false;
    }

    return true;
  };

  const hasPositiveRequiredLoad = (): boolean => {
    const value = Number(String(requiredLoad).replace(',', '.'));
    return !Number.isNaN(value) && value > 0;
  };

  const hasPositiveDepths = (): boolean => {
    return services.every((service, index) => {
      const value = Number(String(depths[getRowKey(service, index)] ?? service.depth ?? '').replace(',', '.'));
      return !Number.isNaN(value) && value > 0;
    });
  };

  const onSave = async () => {
    const foundationSaved = await saveFoundation();
    if (!foundationSaved) {
      return;
    }

    const servicesSaved = await saveServicesDepths();
    if (!servicesSaved) {
      return;
    }

    await refresh();
  };

  const onForm = async () => {
    setValidationError(null);

    if (!hasPositiveRequiredLoad()) {
      setValidationError('Для формирования фундамента требуемая нагрузка должна быть больше нуля.');
      return;
    }

    if (!hasPositiveDepths()) {
      setValidationError('Для формирования фундамента все глубины вхождения должны быть больше нуля.');
      return;
    }

    const foundationSaved = await saveFoundation();
    if (!foundationSaved) {
      return;
    }

    const servicesSaved = await saveServicesDepths();
    if (!servicesSaved) {
      return;
    }

    const action = await dispatch(formFoundationThunk(foundationId));
    if (formFoundationThunk.fulfilled.match(action)) {
      await refresh();
    }
  };

  const onDeleteSoil = async (service: (typeof services)[number]) => {
    if (!isDraft) {
      return;
    }
    setValidationError(null);

    const relationId = getRelationId(service);
    if (relationId !== undefined) {
      const action = await dispatch(removeFoundationSoilByIdThunk(relationId));
      if (removeFoundationSoilByIdThunk.fulfilled.match(action)) {
        await refresh();
      }
      return;
    }

    const soilId = getSoilId(service) ?? soilIdByName[service.soil_name];
    if (soilId !== undefined) {
      const action = await dispatch(removeFoundationSoilThunk({ foundationId, soilId }));
      if (removeFoundationSoilThunk.fulfilled.match(action)) {
        await refresh();
      }
      return;
    }

    setValidationError('Не удалось определить идентификатор грунта для удаления из черновика.');
  };

  if (currentLoading) {
    return <LoadingBlock text="Загрузка фундамента..." />;
  }

  if (!current) {
    return (
      <main className="foundation-container">
        <div className="foundation-card">
          <h1 className="foundation-title">Фундамент не найден</h1>
          {error && <p className="message-error">{error}</p>}
          <Link to="/foundations">К списку заявок</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="foundation-container">
      <div className="foundation-card">
        <div className="foundation-head-row">
          <h1 className="foundation-title">Состав фундамента</h1>
          {isDraft && (
            <button type="button" className="foundation-delete-btn" onClick={onDeleteDraft} disabled={actionLoading}>
              Удалить
            </button>
          )}
        </div>

        <div className="info-boxes">
          <div className="info-box">
            <div className="info-box-label">Номер фундамента</div>
            <div className="info-box-value">#{current.id}</div>
          </div>
          <div className="info-box">
            <div className="info-box-label">Дата создания</div>
            <div className="info-box-value">{current.created_at_display || '-'}</div>
          </div>
          <div className="info-box">
            <div className="info-box-label">Требуемая нагрузка</div>
            <input
              type="text"
              className="info-box-input"
              value={requiredLoad}
              onChange={(e) => setRequiredLoad(e.target.value)}
              readOnly={!isDraft || actionLoading}
            />
          </div>
        </div>

        <div className="items-list">
          {services.map((service, index) => {
            const itemKey = getRowKey(service, index);
            return (
              <div key={itemKey} className="item">
                <div className="item-image">
                  <img src={service.soil_image_url || DEFAULT_IMAGE} alt={service.soil_name} />
                </div>
                <div className="item-content">
                  <h3 className="item-title">{service.soil_name}</h3>
                  <div className="item-details">Расчетное сопротивление грунта:</div>
                  <div className="item-resistance">{service.soil_resistance_display}</div>
                </div>
                <div className="item-depth">
                  <div className="item-depth-label">Глубина вхождения сваи</div>
                  <input
                    type="text"
                    className="item-depth-input"
                    value={depths[itemKey] ?? ''}
                    onChange={(e) => setDepths((prev) => ({ ...prev, [itemKey]: e.target.value }))}
                    readOnly={!isDraft || actionLoading}
                  />
                  {isDraft && (
                    <button
                      type="button"
                      className="item-remove-btn"
                      onClick={() => void onDeleteSoil(service)}
                      disabled={actionLoading}
                    >
                      Удалить грунт
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="results-section">
          <div className="results-label">Результат расчета</div>
          <div className="results-values">
            <div className="result-item">
              <div className="result-value">{current.total_depth ? `${current.total_depth}м` : '—'}</div>
              <div className="result-label">Суммарная глубина</div>
            </div>
            <div className="result-item">
              <div className="result-value">
                {String(current.status) === 'завершён' && current.piles_count == null ? (
                  <span className="inline-spinner" />
                ) : current.piles_count != null ? (
                  `${current.piles_count}шт`
                ) : (
                  '—'
                )}
              </div>
              <div className="result-label">Количество свай</div>
            </div>
          </div>
        </div>

        <div className="foundation-actions">
          <button type="button" className="foundation-primary-btn" disabled={!isDraft || actionLoading} onClick={onSave}>
            Сохранить
          </button>
          <button type="button" className="foundation-primary-btn" disabled={!isDraft || actionLoading} onClick={onForm}>
            Сформировать
          </button>
        </div>

        {actionLoading && <LoadingBlock text="Выполнение запроса..." />}
        {validationError && <p className="message-error">{validationError}</p>}
        {error && <p className="message-error">{error}</p>}
        {success && <p className="message-success">{success}</p>}
      </div>
    </main>
  );
}
