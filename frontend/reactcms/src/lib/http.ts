// Lightweight HTTP helper for dj_rest_auth session-based auth
// Uses credentials: 'include' and sets X-CSRFToken on unsafe methods

const BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000/api/v1";

// Token auth (DRF style: Authorization: Token <key>)
const ENV_TOKEN = (import.meta as any).env?.VITE_API_TOKEN as string | undefined;

function getAuthToken(): string | null {
  try {
    const ls = typeof window !== 'undefined' ? window.localStorage : null;
    const fromLs = ls?.getItem('authToken');
    return (fromLs || ENV_TOKEN || '').trim() || null;
  } catch {
    return (ENV_TOKEN || '').trim() || null;
  }
}

export function setAuthToken(token: string) {
  try { window.localStorage.setItem('authToken', token); } catch {}
}

export function clearAuthToken() {
  try { window.localStorage.removeItem('authToken'); } catch {}
}

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()!.split(";").shift() || null;
  return null;
}

function buildUrl(path: string): string {
  if (path.startsWith("http")) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_URL}${p}`;
}

async function ensureCsrfCookie(): Promise<void> {
  // Hitting a safe GET endpoint that sets csrftoken cookie (commonly any GET)
  // We choose /auth/user/ since it exists in dj_rest_auth; a 401 is fine to just set cookies
  try {
    await fetch(buildUrl("/auth/user/"), {
      method: "GET",
      credentials: "include",
    });
  } catch {}
}

export async function apiGet<T = any>(path: string): Promise<T> {
  const token = getAuthToken();
  const res = await fetch(buildUrl(path), {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Token ${token}` } : {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return (await res.json()) as T;
}

export async function apiPost<T = any>(path: string, body: any): Promise<T> {
  const token = getAuthToken();
  let csrftoken = getCookie("csrftoken");
  if (!csrftoken) {
    await ensureCsrfCookie();
    csrftoken = getCookie("csrftoken");
  }
  const res = await fetch(buildUrl(path), {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(csrftoken ? { "X-CSRFToken": csrftoken } : {}),
      ...(token ? { Authorization: `Token ${token}` } : {}),
    },
    body: JSON.stringify(body ?? {}),
  });
  if (!res.ok) {
    // Try to extract error details
    let message = res.statusText;
    try {
      const data = await res.json();
      message = typeof data === "string" ? data : JSON.stringify(data);
    } catch {
      try { message = await res.text(); } catch {}
    }
    throw new Error(message || `HTTP ${res.status}`);
  }
  try {
    return (await res.json()) as T;
  } catch {
    // No JSON body
    return undefined as unknown as T;
  }
}

export async function apiPostEmpty(path: string): Promise<void> {
  await apiPost(path, {});
}
