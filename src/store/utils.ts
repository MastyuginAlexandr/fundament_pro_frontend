import { ApiError } from '../shared/api/generated';

const fromObject = (value: Record<string, unknown>): string => {
  const entries = Object.entries(value).map(([key, fieldValue]) => {
    if (Array.isArray(fieldValue)) {
      return `${key}: ${fieldValue.join(', ')}`;
    }
    return `${key}: ${String(fieldValue)}`;
  });

  return entries.join('; ');
};

export const getErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof ApiError) {
    const body = error.body as unknown;
    if (typeof body === 'string' && body.trim()) {
      return body;
    }
    if (body && typeof body === 'object') {
      return fromObject(body as Record<string, unknown>);
    }
    return `${fallback} (HTTP ${error.status})`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};

