import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

interface UserMenuProps {
  onClose: () => void;
}

export default function UserMenu({ onClose }: UserMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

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

  const handleLogout = () => {
    // For development, just simulate logout by redirecting to login page
    navigate('/login');
    onClose();
    
    // In a real implementation, we would call the actual logout function:
    // await logout();
  };

  return (
    <div 
      ref={ref}
      className="absolute right-0 mt-2 w-48 py-2 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50 lg:top-12 top-12"
    >
      <button
        onClick={() => { navigate('/profile'); onClose(); }}
        className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        My Profile
      </button>
      <button
        onClick={() => { navigate('/settings'); onClose(); }}
        className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        Settings
      </button>
      <a onClick={() => {navigate('/help/contact-support'); onClose();}} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Help</a>
      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
      <button 
        onClick={handleLogout}
        className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        Sign out
      </button>
    </div>
  );
}
