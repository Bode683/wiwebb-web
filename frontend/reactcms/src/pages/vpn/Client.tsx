export default function VpnClient() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-5 py-4">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">VPN – Client</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Manage client VPN profiles and connections.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Overview</h2>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            Demo content: This page would list client profiles, show connection status, and provide quick actions to download config files.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Quick Actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="px-3 py-2 rounded-md bg-primary text-white text-sm hover:opacity-90">Create Profile</button>
            <button className="px-3 py-2 rounded-md bg-secondary text-secondary-foreground text-sm hover:opacity-90">Import Config</button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5 md:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Recent Profiles</h2>
            <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline">View All</button>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-md border border-gray-200 dark:border-gray-700 p-4">
                <div className="text-sm font-medium text-gray-800 dark:text-white">Client-{i + 1}</div>
                <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">WireGuard • Updated today</div>
                <button className="mt-3 text-xs px-2 py-1 rounded-md bg-accent text-accent-foreground">Download</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
