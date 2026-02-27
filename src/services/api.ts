import type { Soil, SoilFilters, CartIcon, FoundationDetail } from '../types';

// Mock данные для fallback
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

// Проверка доступности API
let apiAvailable: boolean | null = null;

async function checkApiAvailability(): Promise<boolean> {
  if (apiAvailable !== null) {
    return apiAvailable;
  }
  
  try {
    const response = await fetch('/api/soils/', {
      method: 'GET',
      signal: AbortSignal.timeout(2000)
    });
    apiAvailable = response.ok;
    return apiAvailable;
  } catch (error) {
    apiAvailable = false;
    return false;
  }
}

// Базовая функция для fetch с обработкой ошибок
async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
}

// Получить список грунтов с фильтрацией
export async function fetchSoils(filters?: SoilFilters): Promise<Soil[]> {
  const isAvailable = await checkApiAvailability();
  
  if (!isAvailable) {
    console.log('API недоступен, используем mock-данные');
    let filtered = [...mockSoils];
    
    if (filters?.name) {
      const nameLower = filters.name.toLowerCase();
      filtered = filtered.filter(soil => 
        soil.name.toLowerCase().includes(nameLower)
      );
    }
    
    if (filters?.resistance_min !== undefined) {
      filtered = filtered.filter(soil => 
        soil.resistance >= filters.resistance_min!
      );
    }
    if (filters?.resistance_max !== undefined) {
      filtered = filtered.filter(soil => 
        soil.resistance <= filters.resistance_max!
      );
    }
    if (filters?.resistance !== undefined) {
      filtered = filtered.filter(soil => 
        soil.resistance === filters.resistance
      );
    }
    
    return filtered;
  }

  try {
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

    const url = `/api/soils/${params.toString() ? '?' + params.toString() : ''}`;
    const data = await apiFetch<Soil[]>(url);
    return data;
  } catch (error) {
    console.error('Ошибка при загрузке грунтов:', error);
    // Fallback на mock-данные
    let filtered = [...mockSoils];
    if (filters?.name) {
      const nameLower = filters.name.toLowerCase();
      filtered = filtered.filter(soil => 
        soil.name.toLowerCase().includes(nameLower)
      );
    }
    if (filters?.resistance_min !== undefined) {
      filtered = filtered.filter(soil => 
        soil.resistance >= filters.resistance_min!
      );
    }
    if (filters?.resistance_max !== undefined) {
      filtered = filtered.filter(soil => 
        soil.resistance <= filters.resistance_max!
      );
    }
    if (filters?.resistance !== undefined) {
      filtered = filtered.filter(soil => 
        soil.resistance === filters.resistance
      );
    }
    return filtered;
  }
}

// Получить один грунт по ID
export async function fetchSoil(id: number): Promise<Soil | null> {
  const isAvailable = await checkApiAvailability();
  
  if (!isAvailable) {
    console.log('API недоступен, используем mock-данные');
    return mockSoils.find(soil => soil.id === id) || null;
  }

  try {
    const data = await apiFetch<Soil>(`/api/soils/${id}/`);
    return data;
  } catch (error) {
    console.error('Ошибка при загрузке грунта:', error);
    // Fallback на mock-данные
    return mockSoils.find(soil => soil.id === id) || null;
  }
}

// Получить информацию о корзине
export async function fetchCartIcon(): Promise<CartIcon> {
  const isAvailable = await checkApiAvailability();
  
  if (!isAvailable) {
    console.log('API недоступен, используем mock-данные');
    return {
      foundation_id: null,
      items_count: 0
    };
  }

  try {
    const data = await apiFetch<CartIcon>('/api/foundations/cart-icon/');
    return data;
  } catch (error) {
    console.error('Ошибка при загрузке корзины:', error);
    return {
      foundation_id: null,
      items_count: 0
    };
  }
}

// Добавить грунт в фундамент
export async function addToFoundation(soilId: number): Promise<{ foundation_id: number; created: boolean }> {
  const isAvailable = await checkApiAvailability();
  
  if (!isAvailable) {
    console.log('API недоступен, используем mock-данные');
    return {
      foundation_id: 1,
      created: false
    };
  }

  try {
    const data = await apiFetch<{ foundation_id: number; created: boolean }>(
      `/api/soils/${soilId}/add-to-foundation/`,
      {
        method: 'POST',
      }
    );
    return data;
  } catch (error) {
    console.error('Ошибка при добавлении в фундамент:', error);
    throw error;
  }
}

