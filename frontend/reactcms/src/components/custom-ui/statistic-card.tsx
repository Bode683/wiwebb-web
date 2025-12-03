import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface StatisticCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  iconBgClass?: string;
  iconTextClass?: string;
  className?: string;
}

export function StatisticCard({ 
  title, 
  value, 
  icon, 
  iconBgClass = "bg-primary-100 dark:bg-primary-900/40",
  iconTextClass = "text-primary-600 dark:text-primary-400",
  className 
}: StatisticCardProps) {
  return (
    <div className={cn(
      "bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700",
      className
    )}>
      <div className="flex items-center">
        <div className={cn(
          "flex-shrink-0 p-3 rounded-lg",
          iconBgClass
        )}>
          <div className={cn("h-6 w-6", iconTextClass)}>
            {icon}
          </div>
        </div>
        <div className="ml-4">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </h3>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
        </div>
      </div>
    </div>
  );
}