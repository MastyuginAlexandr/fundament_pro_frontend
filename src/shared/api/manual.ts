import axios from 'axios';

export type ManualUserProfile = {
  id: number;
  username: string;
  is_staff: boolean;
  email?: string;
  first_name?: string;
  last_name?: string;
  date_joined: string;
};

export type ManualUserRegistration = {
  username: string;
  password: string;
  password_confirm: string;
  email?: string;
  first_name?: string;
  last_name?: string;
};

export type ManualLoginPayload = {
  username: string;
  password: string;
};

export type ManualSoil = {
  id: number;
  name: string;
  description: string;
  resistance: number;
  resistance_display: string;
  category: string;
  image_key: string | null;
  image_url: string;
  is_deleted: boolean;
  created_at: string;
};

export type ManualSoilFilters = {
  name?: string;
  resistance?: number;
  resistanceMin?: number;
  resistanceMax?: number;
};

const api = axios.create({
  withCredentials: true,
});

export const manualApi = {
  async me(): Promise<ManualUserProfile> {
    const response = await api.get<ManualUserProfile>('/me');
    return response.data;
  },

  async login(payload: ManualLoginPayload): Promise<void> {
    await api.post('/api/users/login/', payload);
  },

  async logout(): Promise<void> {
    await api.post('/api/users/logout/', {});
  },

  async register(payload: ManualUserRegistration): Promise<void> {
    await api.post('/api/users/register/', payload);
  },

  async getProfile(): Promise<ManualUserProfile> {
    const response = await api.get<ManualUserProfile>('/api/users/profile/');
    return response.data;
  },

  async updateProfile(payload: Partial<ManualUserProfile>): Promise<ManualUserProfile> {
    const current = await this.getProfile();
    const response = await api.put<ManualUserProfile>('/api/users/profile/', {
      ...current,
      ...payload,
    });
    return response.data;
  },

  async getSoils(filters?: ManualSoilFilters): Promise<ManualSoil[]> {
    const params = new URLSearchParams();
    if (filters?.name) params.append('name', filters.name);
    if (typeof filters?.resistance === 'number') params.append('resistance', String(filters.resistance));
    if (typeof filters?.resistanceMin === 'number') params.append('resistance_min', String(filters.resistanceMin));
    if (typeof filters?.resistanceMax === 'number') params.append('resistance_max', String(filters.resistanceMax));
    const query = params.toString();
    const response = await api.get<ManualSoil[]>(`/api/soils/${query ? `?${query}` : ''}`);
    return response.data;
  },

  async getSoil(id: number): Promise<ManualSoil> {
    const response = await api.get<ManualSoil>(`/api/soils/${id}/`);
    return response.data;
  },
};
