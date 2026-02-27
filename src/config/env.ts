export type ApiMode = 'relative' | 'localhost' | 'lan';
export type ApiScheme = 'http' | 'https';

interface AppEnv {
  apiMode: ApiMode;
  apiScheme: ApiScheme;
  apiHost: string;
  apiPort: string;
  apiPrefix: string;
  minioScheme: ApiScheme;
  minioHost: string;
  minioPort: string;
  minioBucket: string;
  enableMockFallback: boolean;
  isGithubPages: boolean;
}

const read = (key: string, fallback: string): string => {
  const value = import.meta.env[key];
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
};

const readBool = (key: string, fallback: boolean): boolean => {
  const value = import.meta.env[key];
  if (typeof value !== 'string') {
    return fallback;
  }

  return value.toLowerCase() === 'true';
};

const apiMode = read('VITE_API_MODE', 'relative') as ApiMode;
const apiScheme = read('VITE_API_SCHEME', 'http') as ApiScheme;

export const appEnv: AppEnv = {
  apiMode,
  apiScheme,
  apiHost: read('VITE_API_HOST', '127.0.0.1'),
  apiPort: read('VITE_API_PORT', '8000'),
  apiPrefix: read('VITE_API_PREFIX', '/api'),
  minioScheme: read('VITE_MINIO_SCHEME', 'http') as ApiScheme,
  minioHost: read('VITE_MINIO_HOST', '127.0.0.1'),
  minioPort: read('VITE_MINIO_PORT', '9000'),
  minioBucket: read('VITE_MINIO_BUCKET', 'images'),
  enableMockFallback: readBool('VITE_ENABLE_MOCK_FALLBACK', true),
  isGithubPages: readBool('VITE_GH_PAGES', false),
};

const normalizePrefix = (prefix: string): string => {
  if (!prefix.startsWith('/')) {
    return `/${prefix}`;
  }

  return prefix;
};

export const buildApiBase = (): string => {
  const prefix = normalizePrefix(appEnv.apiPrefix);

  if (appEnv.apiMode === 'relative') {
    return prefix;
  }

  const host = appEnv.apiMode === 'localhost' ? '127.0.0.1' : appEnv.apiHost;
  return `${appEnv.apiScheme}://${host}:${appEnv.apiPort}${prefix}`;
};

export const API_BASE_URL = buildApiBase();

export const MINIO_BASE_URL = `${appEnv.minioScheme}://${appEnv.minioHost}:${appEnv.minioPort}/${appEnv.minioBucket}`;
