import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function Settings() {
  const { user } = useAuth();

  // Local-only demo preferences
  const [theme, setTheme] = useState<string>(
    (typeof localStorage !== "undefined" && localStorage.getItem("pref-theme")) || "system"
  );
  const [emailNotifications, setEmailNotifications] = useState<boolean>(
    (typeof localStorage !== "undefined" && localStorage.getItem("pref-email-notifs") === "true") || false
  );

  const handleSave = () => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("pref-theme", theme);
      localStorage.setItem("pref-email-notifs", String(emailNotifications));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-5 py-4">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Settings</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Manage your account preferences and application options.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-4 xl:grid-cols-3">
        {/* Account */}
        <div className="xl:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Account</h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">Username</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">{user?.username || "—"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">Email</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">{user?.email || "—"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">Role</span>
              <span className="px-2 py-0.5 text-xs rounded-md bg-secondary text-secondary-foreground">
                {user?.role || "user"}
              </span>
            </div>
          </div>
        </div>

        {/* Preferences & Notifications */}
        <div className="xl:col-span-2 grid gap-4 md:grid-cols-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-200">Appearance</h3>
            <div className="mt-4 space-y-4">
              <label className="block text-sm text-gray-700 dark:text-gray-200">Theme</label>
              <select
                className="w-full rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-2 text-sm"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                For demo purposes this is saved locally.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-200">Notifications</h3>
            <div className="mt-4 space-y-4">
              <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
                <input
                  type="checkbox"
                  className="accent-primary-600"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                />
                Email notifications
              </label>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Toggle general product updates. Saved locally in this demo.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5 md:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-200">Save changes</h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                  Applies the preferences above.
                </p>
              </div>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-md bg-primary text-white text-sm hover:opacity-90"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
