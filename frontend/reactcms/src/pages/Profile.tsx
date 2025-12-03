import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { apiGet } from "@/lib/http";

interface ApiUser {
  id: number;
  username: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  is_staff?: boolean;
  is_superuser?: boolean;
  date_joined?: string;
  last_login?: string;
  groups?: Array<{ id: number; name: string }>
  [key: string]: any;
}

export default function Profile() {
  const { user } = useAuth();
  const [apiUser, setApiUser] = useState<ApiUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await apiGet<ApiUser>("/auth/user/");
        if (mounted) {
          setApiUser(data);
          setError(null);
        }
      } catch (e) {
        if (mounted) {
          setError(e instanceof Error ? e.message : "Failed to load profile");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const display = useMemo(() => {
    const base = {
      id: user?.id,
      username: user?.username ?? apiUser?.username,
      email: user?.email ?? apiUser?.email,
      fullName: user?.fullName ?? [apiUser?.first_name, apiUser?.last_name].filter(Boolean).join(" "),
      role: user?.role ?? ((apiUser?.is_superuser || apiUser?.is_staff) ? "admin" : "user"),
      isAdmin: user?.isAdmin ?? !!(apiUser?.is_superuser || apiUser?.is_staff),
      tenantId: user?.tenantId,
      date_joined: apiUser?.date_joined,
      last_login: apiUser?.last_login,
      groups: apiUser?.groups || [],
    };
    return base;
  }, [user, apiUser]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="h-36 w-full rounded-2xl bg-muted animate-pulse mb-6" />
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="card-enhanced p-6">
          <p className="text-destructive font-medium">{error}</p>
        </div>
      </div>
    );
  }

  const initials = (display.fullName || display.username || "?")
    .toString()
    .split(" ")
    .map((s) => s.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const rows: Array<[string, string | number | undefined | null]> = [
    ["Username", display.username],
    ["Email", display.email],
    ["Role", display.role],
    ["Admin", display.isAdmin ? "Yes" : "No"],
    ["User ID", display.id],
    ["Tenant ID", display.tenantId ?? null],
    ["Joined", display.date_joined ? new Date(display.date_joined).toLocaleString() : "—"],
    ["Last login", display.last_login ? new Date(display.last_login).toLocaleString() : "—"],
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-5 py-4 flex items-center gap-4">
          <div className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg md:text-xl font-bold">
            {initials}
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight truncate">{display.fullName || display.username}</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 truncate">{display.email}</p>
          </div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid gap-4 xl:grid-cols-3">
        {/* About card */}
        <div className="xl:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Overview</h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">Role</span>
              <span className="px-2 py-0.5 text-xs rounded-md bg-secondary text-secondary-foreground">{display.role}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">Admin</span>
              <span className="text-sm font-medium">{display.isAdmin ? 'Yes' : 'No'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">User ID</span>
              <span className="text-sm font-medium">{display.id}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">Tenant ID</span>
              <span className="text-sm font-medium">{display.tenantId ?? '—'}</span>
            </div>
          </div>
        </div>

        {/* Account details */}
        <div className="xl:col-span-2 grid gap-4 md:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
              <span className="text-xs uppercase tracking-wider text-gray-600 dark:text-gray-300">{label}</span>
              <div className="mt-2 text-base font-medium text-gray-800 dark:text-white break-words">{value ?? '—'}</div>
            </div>
          ))}

          {/* Groups */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5 md:col-span-2">
            <span className="text-xs uppercase tracking-wider text-gray-600 dark:text-gray-300">Groups</span>
            {display.groups && display.groups.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {display.groups.map((g) => (
                  <span key={g.id} className="px-2.5 py-1 rounded-md bg-accent text-accent-foreground text-xs">
                    {g.name}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">No group memberships</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
