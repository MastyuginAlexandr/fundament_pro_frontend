export const assetPath = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL;
  const clean = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${base}${clean}`;
};
