import {
  apiGet,
  apiPost,
  apiPostEmpty,
  setAuthToken,
  clearAuthToken,
} from "@/lib/http";

export interface ApiUserRaw {
  id?: number;
  pk?: number;
  username?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  name?: string;
  is_superuser?: boolean;
  is_staff?: boolean;
  tenantId?: number;
}

export interface User {
  id: number;
  username: string;
  fullName: string;
  email: string;
  role: string;
  isAdmin: boolean;
  tenantId?: number;
}

export function mapApiUser(apiUser: ApiUserRaw): User {
  const first = apiUser.first_name || "";
  const last = apiUser.last_name || "";
  const fullName =
    first || last
      ? `${first} ${last}`.trim()
      : ((apiUser.name || apiUser.username || "") as string);
  const isAdmin = !!(apiUser.is_superuser || apiUser.is_staff);
  return {
    id: apiUser.id ?? apiUser.pk ?? 0,
    username: apiUser.username ?? "",
    fullName,
    email: apiUser.email ?? "",
    role: isAdmin ? "admin" : "user",
    isAdmin,
    tenantId: apiUser.tenantId ?? undefined,
  };
}

export async function fetchMe() {
  const raw = await apiGet<ApiUserRaw>("/auth/user/");
  return mapApiUser(raw);
}

export async function loginRequest(username: string, password: string) {
  const loginResp = await apiPost<any>("/auth/login/", { username, password });
  const token: string | undefined =
    loginResp?.key || loginResp?.token || loginResp?.access;
  if (token) setAuthToken(token);
  // Return mapped user right away
  const me = await fetchMe();
  return me;
}

export async function logoutRequest() {
  try {
    await apiPostEmpty("/auth/logout/");
  } catch {}
  clearAuthToken();
}

// Registration (dj-rest-auth default: /auth/registration/)
// Accepts flexible payload to support common serializers
// e.g. { email, username?, password1, password2 } or { email, password }
export async function registerRequest(payload: Record<string, any>) {
  const resp = await apiPost<any>('/auth/registration/', payload);
  const token: string | undefined = resp?.key || resp?.token || resp?.access;
  if (token) {
    setAuthToken(token);
  }
  try {
    const me = await fetchMe();
    return me;
  } catch {
    // Some setups do not auto-login on registration
    return null;
  }
}
