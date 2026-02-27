import type { Soil, SoilFilters, CartIcon } from '../types';
import { API_BASE_URL, MINIO_BASE_URL, appEnv } from '../config/env';

const mockSoils: Soil[] = [
  {
    id: 1,
    name: 'Песок средней плотности',
    description: 'Песчаный грунт средней плотности с хорошими несущими свойствами. Подходит для большинства типов фундаментов.',
    resistance: 200,
    resistance_display: 'R = 200 кПа',
    category: 'Средняя плотность',
    image_key: null,
    image_url: '',
    is_deleted: false,
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 2,
    name: 'Глина твёрдая',
    description: 'Твёрдая глинистая порода с высокими несущими способностями. Требует особого подхода при проектировании фундамента.',
    resistance: 300,
    resistance_display: 'R = 300 кПа',
    category: 'Высокая плотность',
    image_key: null,
    image_url: '',
    is_deleted: false,
    created_at: '2024-01-16T10:00:00Z'
  },
  {
    id: 3,
    name: 'Суглинок твёрдый',
    description: 'Твёрдый суглинистый грунт с удовлетворительными несущими свойствами. Широко распространён в средней полосе России.',
    resistance: 250,
    resistance_display: 'R = 250 кПа',
    category: 'Средняя плотность',
    image_key: null,
    image_url: '',
    is_deleted: false,
    created_at: '2024-01-17T10:00:00Z'
  },
  {
    id: 4,
    name: 'Песок плотный',
    description: 'Плотный песчаный грунт с отличными несущими свойствами. Идеален для устройства свайных фундаментов.',
    resistance: 350,
    resistance_display: 'R = 350 кПа',
    category: 'Высокая плотность',
    image_key: null,
    image_url: '',
    is_deleted: false,
    created_at: '2024-01-18T10:00:00Z'
  },
  {
    id: 5,
    name: 'Глина мягкая',
    description: 'Мягкая глинистая порода с низкими несущими способностями. Требует дополнительных мер по укреплению основания.',
    resistance: 150,
    resistance_display: 'R = 150 кПа',
    category: 'Низкая плотность',
    image_key: null,
    image_url: '',
    is_deleted: false,
    created_at: '2024-01-19T10:00:00Z'
  }
];

const applyMockFilters = (items: Soil[], filters?: SoilFilters): Soil[] => {
  let filtered = [...items];

  if (filters?.name) {
    const nameLower = filters.name.toLowerCase();
    filtered = filtered.filter((soil) => soil.name.toLowerCase().includes(nameLower));
  }

  if (filters?.resistance_min !== undefined) {
    filtered = filtered.filter((soil) => soil.resistance >= filters.resistance_min!);
  }

  if (filters?.resistance_max !== undefined) {
    filtered = filtered.filter((soil) => soil.resistance <= filters.resistance_max!);
  }

  if (filters?.resistance !== undefined) {
    filtered = filtered.filter((soil) => soil.resistance === filters.resistance);
  }

  return filtered;
};

let apiAvailable: boolean | null = null;

const mapSoilMedia = (soil: Soil): Soil => {
  const key = soil.image_key?.trim();
  if (key) {
    const imageUrl = import.meta.env.DEV
      ? `/minio/${appEnv.minioBucket}/${key}`
      : `${MINIO_BASE_URL}/${key}`;
    return {
      ...soil,
      image_url: imageUrl,
    };
  }

  if (!soil.image_url) {
    return soil;
  }

  try {
    const current = new URL(soil.image_url);
    const imageUrl = import.meta.env.DEV
      ? `/minio${current.pathname}`
      : `${appEnv.minioScheme}://${appEnv.minioHost}:${appEnv.minioPort}${current.pathname}`;
    return {
      ...soil,
      image_url: imageUrl,
    };
  } catch {
    return soil;
  }
};

console.info('[API CONFIG]', {
  apiMode: appEnv.apiMode,
  apiScheme: appEnv.apiScheme,
  apiBaseUrl: API_BASE_URL,
  enableMockFallback: appEnv.enableMockFallback,
});

async function checkApiAvailability(): Promise<boolean> {
  if (apiAvailable !== null) {
    return apiAvailable;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/soils/`, {
      method: 'GET',
      signal: AbortSignal.timeout(2500),
    });

    apiAvailable = response.ok;
    return apiAvailable;
  } catch {
    apiAvailable = false;
    return false;
  }
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    // For Pages/LAN access we keep requests stateless to avoid CORS credential restrictions.
    credentials: 'omit',
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchSoils(filters?: SoilFilters): Promise<Soil[]> {
  const isAvailable = await checkApiAvailability();

  if (!isAvailable && appEnv.enableMockFallback) {
    return applyMockFilters(mockSoils, filters);
  }

  const params = new URLSearchParams();
  if (filters?.name) {
    params.append('name', filters.name);
  }
  if (filters?.resistance_min !== undefined) {
    params.append('resistance_min', filters.resistance_min.toString());
  }
  if (filters?.resistance_max !== undefined) {
    params.append('resistance_max', filters.resistance_max.toString());
  }
  if (filters?.resistance !== undefined) {
    params.append('resistance', filters.resistance.toString());
  }

  try {
    const path = `/soils/${params.toString() ? `?${params.toString()}` : ''}`;
    const data = await apiFetch<Soil[]>(path);
    return data.map(mapSoilMedia);
  } catch (error) {
    if (appEnv.enableMockFallback) {
      console.warn('API недоступен, используем mock', error);
      return applyMockFilters(mockSoils, filters).map(mapSoilMedia);
    }
    throw error;
  }
}

export async function fetchSoil(id: number): Promise<Soil | null> {
  const isAvailable = await checkApiAvailability();

  if (!isAvailable && appEnv.enableMockFallback) {
    return mockSoils.find((soil) => soil.id === id) || null;
  }

  try {
    const data = await apiFetch<Soil>(`/soils/${id}/`);
    return mapSoilMedia(data);
  } catch (error) {
    if (appEnv.enableMockFallback) {
      const soil = mockSoils.find((item) => item.id === id) || null;
      return soil ? mapSoilMedia(soil) : null;
    }
    throw error;
  }
}

export async function fetchCartIcon(): Promise<CartIcon> {
  const isAvailable = await checkApiAvailability();

  if (!isAvailable) {
    return {
      foundation_id: null,
      items_count: 0,
    };
  }

  try {
    return await apiFetch<CartIcon>('/foundations/cart-icon/');
  } catch {
    return {
      foundation_id: null,
      items_count: 0,
    };
  }
}

export async function addToFoundation(soilId: number): Promise<{ foundation_id: number; created: boolean }> {
  return apiFetch<{ foundation_id: number; created: boolean }>(`/soils/${soilId}/add-to-foundation/`, {
    method: 'POST',
  });
}
