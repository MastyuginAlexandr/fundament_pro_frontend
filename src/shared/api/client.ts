import { OpenAPI } from './generated';

const getCookie = (name: string): string | undefined => {
  const cookieString = typeof document !== 'undefined' ? document.cookie : '';
  if (!cookieString) {
    return undefined;
  }

  return cookieString
    .split(';')
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${name}=`))
    ?.split('=')
    .slice(1)
    .join('=');
};

OpenAPI.BASE = '';
OpenAPI.CREDENTIALS = 'include';
OpenAPI.WITH_CREDENTIALS = true;
OpenAPI.HEADERS = async () => {
  const csrf = getCookie('csrftoken');
  const headers: Record<string, string> = {};
  if (csrf) {
    headers['X-CSRFToken'] = csrf;
  }
  return headers;
};
