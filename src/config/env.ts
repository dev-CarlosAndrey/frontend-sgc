// Endereço do backend, lido da variável de ambiente VITE_API_URL (RNF20).
// Defina no arquivo .env (veja .env.example); sem ela, usa o backend local de desenvolvimento.
// Informe só a origem, sem /api/v1 e sem barra no final (ex.: https://sgc.fpo.edu.br).
const DEFAULT_API_ORIGIN = 'http://localhost:8080';

export const API_ORIGIN = (import.meta.env.VITE_API_URL || DEFAULT_API_ORIGIN).replace(/\/+$/, '');

export const API_BASE_URL = `${API_ORIGIN}/api/v1`;

// Monta a URL completa de um arquivo servido pelo backend (ex.: /uploads/assets/x.jpg).
export const resolveUploadUrl = (url?: string | null) => {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  return `${API_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
};
