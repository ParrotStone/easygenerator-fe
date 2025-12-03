/// <reference types="vite/client" />
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const controller = new AbortController();
const signal = controller.signal;

export const fetcher = async (url: string, method?: string, data?: unknown, headers?: HeadersInit | undefined) => {
  const res = await fetch(`${API_BASE_URL}${url}`, {
    method: method ?? 'GET',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: data ? JSON.stringify(data) : null,
    signal,
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || `Request failed with status ${res.status}`);
  }

  return json;
};
