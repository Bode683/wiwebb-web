import { useEffect, useRef } from "react";

interface NotificationsProps {
  onClose: () => void;
}

export default function Notifications({ onClose }: NotificationsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose();
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const notifications = [
    {
      id: 1,
      type: "error",
      title: "Hotspot Offline",
      message: "Pool Area at Oceanview Resort is offline",
      time: "10 minutes ago",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    },
    {
      id: 2,
      type: "success",
      title: "New Tenant Registered",
      message: "City Library has registered as a new tenant",
      time: "2 hours ago",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      )
    },
    {
      id: 3,
      type: "info",
      title: "Payment Received",
      message: "$1,200 received from Oceanview Resort",
      time: "Yesterday",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    }
  ];

  return (
    <div 
      ref={ref}
      className="origin-top-right absolute right-0 mt-2 w-96 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 z-50 lg:top-16 lg:right-6 top-16 right-2"
    >
      <div className="py-2 divide-y divide-gray-200 dark:divide-gray-700">
        <div className="px-4 py-3 flex justify-between items-center">
          <h3 className="text-sm font-medium text-gray-800 dark:text-white">Notifications</h3>
          <button className="text-xs text-primary-600 dark:text-primary-400 hover:underline">Mark all as read</button>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {notifications.map(notification => (
            <a href="#" key={notification.id} className="block px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700">
              <div className="flex">
                <div className="shrink-0">
                  <span className={`inline-flex items-center justify-center h-10 w-10 rounded-full 
                    ${notification.type === 'error' ? 'bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300' : 
                      notification.type === 'success' ? 'bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300' : 
                      'bg-blue-100 text-blue-500 dark:bg-blue-900 dark:text-blue-300'}`}>
                    {notification.icon}
                  </span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{notification.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{notification.message}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{notification.time}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
        
        <div className="px-4 py-2 text-center">
          <a href="#" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">View all notifications</a>
        </div>
      </div>
    </div>
  );
}
