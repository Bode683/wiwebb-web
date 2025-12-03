import { useState } from "react";
import { useLocation } from "react-router-dom";
import Notifications from "./Notifications";
import UserMenu from "./UserMenu";
const logoImage = "/wiweeb_logo_color.png";

export default function DesktopHeader() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  
  // Mock user for development while authentication is being fixed
  const user = { fullName: "Admin" };

  return (
    <header className="hidden lg:flex bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 h-16 px-6 items-center justify-between">
      <div className="flex items-center">
        <img src={logoImage} alt="Wiweeb Logo" className="h-8 mr-4" />
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white capitalize">
          {location.pathname === '/' ? 'Dashboard' : location.pathname.split('/').filter(Boolean).join(' ')}
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setShowNotifications(!showNotifications)} 
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 relative"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)} 
            className="flex items-center space-x-2"
          >
            <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 border-2 border-gray-200 dark:border-gray-600">
              {user?.fullName.charAt(0)}
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{user?.fullName}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {showUserMenu && (
            <UserMenu onClose={() => setShowUserMenu(false)} />
          )}
        </div>
      </div>

      {/* Show notifications dropdown when notifications button is clicked */}
      {showNotifications && (
        <Notifications onClose={() => setShowNotifications(false)} />
      )}
    </header>
  );
}