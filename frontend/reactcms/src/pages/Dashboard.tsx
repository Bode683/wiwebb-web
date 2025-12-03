import { StatisticCard } from "@/components/custom-ui/statistic-card";
import { SystemHealthCard } from "@/components/custom-ui/system-health-card";
import { Building, Wifi, Users, DollarSign } from "lucide-react";
import statsSeed from "../../json_data/dashboard_stats.json";
import hotspotsSeed from "../../json_data/hotspots.json";

export default function Dashboard() {
  const stats = statsSeed as { totalTenants: number; activeHotspots: number; totalUsers: number; monthlyRevenue: number };
  const hotspots: Array<any> = hotspotsSeed as Array<any>;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatisticCard 
          title="Total Tenants" 
          value={stats.totalTenants || 0} 
          icon={<Building />}
        />
        
        <StatisticCard 
          title="Active Hotspots" 
          value={stats.activeHotspots || 0} 
          icon={<Wifi />}
          iconBgClass="bg-green-50 dark:bg-green-900/30"
          iconTextClass="text-green-600 dark:text-green-400"
        />
        
        <StatisticCard 
          title="Total Users" 
          value={stats.totalUsers || 0} 
          icon={<Users />}
          iconBgClass="bg-purple-50 dark:bg-purple-900/30"
          iconTextClass="text-purple-600 dark:text-purple-400"
        />
        
        <StatisticCard 
          title="Monthly Revenue" 
          value={`$${stats.monthlyRevenue || 0}`} 
          icon={<DollarSign />}
          iconBgClass="bg-yellow-50 dark:bg-yellow-900/30"
          iconTextClass="text-yellow-600 dark:text-yellow-400"
        />
      </div>

      {/* System Health Card */}
      <SystemHealthCard />

      {/* Recent Hotspot Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-800 dark:text-white">Recent Hotspot Activity</h3>
          <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Hotspot</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tenant</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Connected Users</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Bandwidth</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {hotspots && hotspots.slice(0, 4).map((hotspot) => (
                <tr key={hotspot.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800 dark:text-white">{hotspot.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{hotspot.tenantName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      hotspot.status === 'Online' 
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
                        : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                    }`}>
                      {hotspot.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{hotspot.clients}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{hotspot.bandwidth}</td>
                </tr>
              ))}
              
              {!hotspots || hotspots.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                    No hotspot data available
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
