import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";
import DesktopHeader from "@/components/DesktopHeader";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme, toggleTheme } = useTheme();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  // Use useEffect to handle redirects safely
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  // Show loading while checking authentication
  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 antialiased flex h-screen overflow-hidden text-gray-800 dark:text-gray-200 font-sans">
      {/* Mobile Header */}
      <MobileHeader toggleTheme={toggleTheme} isDarkMode={theme === 'dark'} />
      
      {/* Sidebar */}
      <Sidebar 
        open={sidebarOpen} 
        toggleSidebar={toggleSidebar} 
        isDarkMode={theme === 'dark'}
        toggleTheme={toggleTheme}
      />
      
      {/* Collapsed sidebar button */}
      {!sidebarOpen && (
        <div className="fixed z-20 top-4 left-4 lg:flex hidden">
          <button 
            onClick={toggleSidebar} 
            className="p-2 rounded-md bg-white dark:bg-gray-800 shadow-md dark:shadow-gray-900/30 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      )}
      
      {/* Main Content */}
      <div 
        className={`${sidebarOpen ? 'lg:pl-64' : 'lg:pl-0'} flex-1 flex flex-col transition-all duration-300 ease-in-out min-h-screen pt-16 lg:pt-0`}
      >
        {/* Desktop Header */}
        <DesktopHeader />
        
        {/* Content Area */}
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
