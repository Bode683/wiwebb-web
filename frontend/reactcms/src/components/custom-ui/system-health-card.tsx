import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export interface Service {
  name: string;
  status: 'healthy' | 'warning' | 'critical';
  uptime?: string;
  responseTime?: string;
}

export interface SystemHealthCardProps {
  services?: Service[];
  className?: string;
}

function getStatusIcon(status: string): ReactNode {
  switch (status) {
    case 'healthy':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'warning':
      return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    case 'critical':
      return <XCircle className="h-4 w-4 text-red-500" />;
    default:
      return <CheckCircle className="h-4 w-4 text-gray-400" />;
  }
}

function getStatusBadge(status: string): ReactNode {
  const baseClasses = "px-2 py-1 text-xs font-medium rounded-full";
  
  switch (status) {
    case 'healthy':
      return <span className={cn(baseClasses, "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400")}>Healthy</span>;
    case 'warning':
      return <span className={cn(baseClasses, "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400")}>Warning</span>;
    case 'critical':
      return <span className={cn(baseClasses, "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400")}>Critical</span>;
    default:
      return <span className={cn(baseClasses, "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400")}>Unknown</span>;
  }
}

export function SystemHealthCard({ services = [], className }: SystemHealthCardProps) {
  const defaultServices: Service[] = [
    { name: "Database", status: "healthy", uptime: "99.9%", responseTime: "12ms" },
    { name: "Authentication", status: "healthy", uptime: "99.8%", responseTime: "8ms" },
    { name: "API Gateway", status: "healthy", uptime: "99.9%", responseTime: "15ms" },
    { name: "Billing Service", status: "warning", uptime: "98.5%", responseTime: "45ms" },
  ];

  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <div className={cn(
      "bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700",
      className
    )}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        System Health
      </h3>
      <div className="space-y-3">
        {displayServices.map((service, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getStatusIcon(service.status)}
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {service.name}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              {service.uptime && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {service.uptime} uptime
                </span>
              )}
              {service.responseTime && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {service.responseTime}
                </span>
              )}
              {getStatusBadge(service.status)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}