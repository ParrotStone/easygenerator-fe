export const API_BASE_URL = 'http://localhost:3000/auth';

export const controller = new AbortController();
const signal = controller.signal;

export const fetcher = (url: string, method?: string, data?: unknown) =>
  fetch(url, {
    method: method ?? 'GET',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: data ? JSON.stringify(data) : null,
    signal,
  }).then((data) => data.json());
