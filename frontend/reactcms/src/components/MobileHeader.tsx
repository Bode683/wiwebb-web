import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Notifications from "./Notifications";
import UserMenu from "./UserMenu";
import { 
  getVisibleSections, 
  getVisibleItems, 
  getIcon,
  type NavigationSection,
  type NavigationItem,
  type User as NavUser
} from "@/config/navigation";

const logoImage = "/wiweeb_logo_color.png";

interface MobileHeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function MobileHeader({ isDarkMode, toggleTheme }: MobileHeaderProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Convert auth user to navigation user type
  const navUser: NavUser | null = user ? {
    role: user.role
  } : null;

  // Get visible sections based on user permissions
  const visibleSections = navUser ? getVisibleSections(navUser) : [];

  // Dynamic expanded state for each group
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    visibleSections.forEach(section => {
      if (section.type === 'group') {
        initial[section.id] = section.isActive(location.pathname);
      }
    });
    return initial;
  });

  const toggleGroup = (sectionId: string) => {
    setExpandedGroups(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setShowMobileMenu(false);
  };

  const renderSingleItem = (section: NavigationSection) => {
    if (!section.to) return null;
    
    const IconComponent = getIcon(section.icon);
    const isActive = section.isActive(location.pathname);

    return (
      <button
        key={section.id}
        onClick={() => handleNavigation(section.to!)}
        className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${
          isActive 
            ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
            : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
      >
        {section.id === 'dashboard' ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        ) : section.id === 'security' ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        ) : (
          <IconComponent className="mr-3 h-5 w-5" />
        )}
        {section.label}
      </button>
    );
  };

  const renderGroupItem = (section: NavigationSection) => {
    if (!section.group || !navUser) return null;

    const group = section.group;
    const IconComponent = getIcon(section.icon);
    const isActive = section.isActive(location.pathname);
    const isExpanded = expandedGroups[section.id];
    const visibleItems = getVisibleItems(group, navUser);

    const openGroup = () =>
      setExpandedGroups((prev) => ({ ...prev, [section.id]: true }));
    const closeGroup = () =>
      setExpandedGroups((prev) => ({ ...prev, [section.id]: false }));

    return (
      <div
        key={section.id}
        className="group/section"
        onMouseEnter={openGroup}
        onMouseLeave={closeGroup}
      >
        <button
          onClick={() => toggleGroup(section.id)}
          aria-expanded={isExpanded}
          aria-controls={`submenu-${section.id}`}
          className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/40 ${
            isActive
              ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <div className="flex items-center">
            <IconComponent className="mr-3 h-5 w-5" />
            {section.label}
          </div>
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </button>

        {isExpanded && (
          <div
            id={`submenu-${section.id}`}
            className="ml-6 mt-1 space-y-1 overflow-hidden transition-all"
          >
            {visibleItems.map((item: NavigationItem) => {
              const ItemIconComponent = getIcon(item.icon);
              const itemIsActive = item.isActive(location.pathname);

              // Special handling for tenants icon
              if (item.id === 'tenants') {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.to)}
                    className={`flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/40 ${
                      itemIsActive
                        ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {item.label}
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.to)}
                  className={`flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/40 ${
                    itemIsActive
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <ItemIconComponent className="mr-2 h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <button onClick={() => setShowMobileMenu(true)} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 dark:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <img src={logoImage} alt="Wiweeb Logo" className="h-8" />
            <span className="font-semibold text-gray-800 dark:text-white">WiFi Manager</span>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowNotifications(!showNotifications)} 
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 relative"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 border-2 border-gray-200 dark:border-gray-600">
                {user?.fullName?.charAt(0) ?? user?.email?.[0]?.toUpperCase() ?? '?'}
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setShowMobileMenu(false)}
        >
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75"></div>

          <div
            className="relative flex flex-col w-5/6 max-w-sm py-4 bg-white dark:bg-gray-800 h-full"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <img src={logoImage} alt="Wiweeb Logo" className="h-8" />
                <span className="font-semibold text-gray-800 dark:text-white">WiFi Manager</span>
              </div>
              <button onClick={() => setShowMobileMenu(false)} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="px-2 py-3 space-y-1">
              {visibleSections.map((section: NavigationSection) => {
                if (section.type === 'single') {
                  return renderSingleItem(section);
                } else if (section.type === 'group') {
                  return renderGroupItem(section);
                }
                return null;
              })}
            </div>
            
            <div className="mt-auto px-4 py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Dark Mode</span>
                <button 
                  onClick={toggleTheme}
                  className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${
                    isDarkMode ? 'bg-primary-600' : 'bg-gray-300'
                  }`}
                >
                  <span className="sr-only">Toggle Dark Mode</span>
                  <span 
                    className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                      isDarkMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  ></span>
                </button>
              </div>
              
              {user && (
                <div className="mt-4">
                  <button className="flex items-center text-sm text-gray-700 dark:text-gray-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Settings
                  </button>
                </div>
              )}
              
              {user && (
                <div className="mt-3">
                  <button onClick={() => navigate('/profile')} className="flex items-center text-sm text-gray-700 dark:text-gray-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Profile
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Show notifications dropdown when notifications button is clicked */}
      {showNotifications && (
        <Notifications onClose={() => setShowNotifications(false)} />
      )}

      {/* Show user menu dropdown when user button is clicked */}
      {showUserMenu && (
        <UserMenu onClose={() => setShowUserMenu(false)} />
      )}
    </>
  );
}
