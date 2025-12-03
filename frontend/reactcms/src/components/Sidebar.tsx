import { useLocation, useNavigate } from "react-router-dom";
import { Wifi, ChevronDown, ChevronRight, Building2, Shield, Users as UsersIcon, FileText, Activity, Server, UserPlus, ScrollText, ShieldCheck, BadgeCheck, Globe, LifeBuoy, Headset, BookOpen, Info, GitBranch, Wallet, Layers, CreditCard, BarChart2 } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
const logoImage = "/wiweeb_logo_color.png";

interface SidebarProps {
  open: boolean;
  toggleSidebar: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Sidebar({ open, toggleSidebar, isDarkMode, toggleTheme }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [radiusExpanded, setRadiusExpanded] = useState(location.pathname.startsWith('/radius'));
  const [vpnExpanded, setVpnExpanded] = useState(location.pathname.startsWith('/vpn'));
  const [orgsExpanded, setOrgsExpanded] = useState(
    location.pathname.startsWith('/organizations') ||
    location.pathname === '/users' ||
    location.pathname === '/tenants'
  );
  const [certsExpanded, setCertsExpanded] = useState(location.pathname.startsWith('/certs'));
  const [ipamExpanded, setIpamExpanded] = useState(location.pathname.startsWith('/ipam'));
  const [helpExpanded, setHelpExpanded] = useState(location.pathname.startsWith('/help'));
  const [subscriptionsExpanded, setSubscriptionsExpanded] = useState(
    location.pathname.startsWith('/subscriptions') ||
    location.pathname === '/billing'
  );
  const [monitoringExpanded, setMonitoringExpanded] = useState(location.pathname.startsWith('/monitoring'));

  // Real user from auth context
  const { user } = useAuth();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const isRadiusActive = () => {
    return location.pathname.startsWith('/radius');
  };

  const toggleRadiusDropdown = () => {
    setRadiusExpanded(!radiusExpanded);
  };

  const isVpnActive = () => {
    return location.pathname.startsWith('/vpn');
  };

  const toggleVpnDropdown = () => {
    setVpnExpanded(!vpnExpanded);
  };

  const isOrganizationsActive = () => {
    return (
      location.pathname.startsWith('/organizations') ||
      location.pathname === '/users' ||
      location.pathname === '/tenants'
    );
  };

  const toggleOrganizationsDropdown = () => {
    setOrgsExpanded(!orgsExpanded);
  };

  const isCertsActive = () => {
    return location.pathname.startsWith('/certs');
  };

  const toggleCertsDropdown = () => {
    setCertsExpanded(!certsExpanded);
  };

  const isIpamActive = () => {
    return location.pathname.startsWith('/ipam');
  };

  const toggleIpamDropdown = () => {
    setIpamExpanded(!ipamExpanded);
  };

  const isHelpActive = () => {
    return location.pathname.startsWith('/help');
  };

  const toggleHelpDropdown = () => {
    setHelpExpanded(!helpExpanded);
  };

  const isSubscriptionsActive = () => {
    return (
      location.pathname.startsWith('/subscriptions') ||
      location.pathname === '/billing'
    );
  };

  const toggleSubscriptionsDropdown = () => {
    setSubscriptionsExpanded(!subscriptionsExpanded);
  };

  const isMonitoringActive = () => {
    return location.pathname.startsWith('/monitoring');
  };

  const toggleMonitoringDropdown = () => {
    setMonitoringExpanded(!monitoringExpanded);
  };

  return (
    <aside 
      className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed z-20 inset-y-0 left-0 w-64 transform transition-transform duration-300 ease-in-out bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden lg:flex lg:flex-col`}
    >
      <div className="flex items-center justify-between h-20 px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex flex-col items-center justify-center text-center">
          <img src={logoImage} alt="Wiweeb Logo" className="h-8" />
          <span className="mt-1 font-semibold text-gray-800 dark:text-white leading-tight text-xs sm:text-sm px-1">
            <span className="hidden xl:inline">Cloud Hotspot WiFi Manager</span>
            <span className="xl:hidden">WiFi Manager</span>
          </span>
        </div>
        <button onClick={toggleSidebar} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <nav className="mt-5 px-2 space-y-1">
          <div
            onClick={() => navigate('/')}
            className={`flex items-center w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
              isActive('/') 
                ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
            Dashboard
          </div>

          {/* VPN Dropdown */}
          <div>
            <div
              onClick={() => toggleVpnDropdown()}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isVpnActive()
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <Shield className="mr-3 h-5 w-5" />
                VPN
              </div>
              {vpnExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>

            {vpnExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/vpn/client')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/vpn/client')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <UserPlus className="mr-2 h-4 w-4" />
                  Client
                </div>
                <div
                  onClick={() => navigate('/vpn/site-to-site')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/vpn/site-to-site')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <GitBranch className="mr-2 h-4 w-4" />
                  Site-to-site
                </div>
              </div>
            )}
          </div>

          {/* Groups & Organizations Dropdown */}
          <div>
            <div
              onClick={() => toggleOrganizationsDropdown()}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isOrganizationsActive()
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <Building2 className="mr-3 h-5 w-5" />
                Groups & Organizations
              </div>
              {orgsExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>

            {orgsExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/organizations')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/organizations')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Building2 className="mr-2 h-4 w-4" />
                  Organizations
                </div>
                <div
                  onClick={() => navigate('/organizations/groups-permissions')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/organizations/groups-permissions')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Groups & Permissions
                </div>
                <div
                  onClick={() => navigate('/organizations/users')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/organizations/users')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <UsersIcon className="mr-2 h-4 w-4" />
                  Organization Users
                </div>
                <div
                  onClick={() => navigate('/users')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/users')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <UsersIcon className="mr-2 h-4 w-4" />
                  Users
                </div>
                <div
                  onClick={() => navigate('/tenants')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/tenants')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Tenants
                </div>
              </div>
            )}
          </div>

          

          {/* Monitoring Dropdown */}
          <div>
            <div
              onClick={() => toggleMonitoringDropdown()}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isMonitoringActive()
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <Activity className="mr-3 h-5 w-5" />
                Monitoring
              </div>
              {monitoringExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>

            {monitoringExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/monitoring/hotspots')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/monitoring/hotspots')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Wifi className="mr-2 h-4 w-4" />
                  Hotspots
                </div>
                <div
                  onClick={() => navigate('/monitoring/reports')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/monitoring/reports')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <BarChart2 className="mr-2 h-4 w-4" />
                  Reports
                </div>
              </div>
            )}
          </div>

          {/* Subscriptions Dropdown */}
          <div>
            <div
              onClick={() => toggleSubscriptionsDropdown()}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isSubscriptionsActive()
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <Wallet className="mr-3 h-5 w-5" />
                Subscriptions
              </div>
              {subscriptionsExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>

            {subscriptionsExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/subscriptions/plans')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/subscriptions/plans')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Layers className="mr-2 h-4 w-4" />
                  Plans
                </div>
                {/*
                <div
                  onClick={() => navigate('/subscriptions/orders')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/subscriptions/orders')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Orders
                </div>
                */}
                <div
                  onClick={() => navigate('/billing')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/billing')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Billing
                </div>
                <div
                  onClick={() => navigate('/subscriptions/payments')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/subscriptions/payments')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Payments
                </div>
              </div>
            )}
          </div>


          {/* RADIUS Dropdown */}
          <div>
            <div 
              onClick={toggleRadiusDropdown}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isRadiusActive() 
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <Wifi className="mr-3 h-5 w-5" />
                RADIUS
              </div>
              {radiusExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>
            
            {radiusExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/radius/users')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/radius/users') 
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <UsersIcon className="mr-2 h-4 w-4" />
                  Users
                </div>
                <div
                  onClick={() => navigate('/radius/groups')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/radius/groups') 
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Groups
                </div>
                <div
                  onClick={() => navigate('/radius/accounting')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/radius/accounting') 
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Accounting
                </div>
                <div
                  onClick={() => navigate('/radius/active-sessions')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/radius/active-sessions') 
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Activity className="mr-2 h-4 w-4" />
                  Active Sessions
                </div>
                <div
                  onClick={() => navigate('/radius/nas-devices')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/radius/nas-devices') 
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Server className="mr-2 h-4 w-4" />
                  NAS Devices
                </div>
                <div
                  onClick={() => navigate('/radius/batch-user-creation')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/radius/batch-user-creation') 
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <UserPlus className="mr-2 h-4 w-4" />
                  Batch User Creation
                </div>
                <div
                  onClick={() => navigate('/radius/post-auth-log')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/radius/post-auth-log') 
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <ScrollText className="mr-2 h-4 w-4" />
                  Post Auth Log
                </div>
              </div>
            )}
          </div>

          {/* CAs & Certificates Dropdown */}
          <div>
            <div
              onClick={() => toggleCertsDropdown()}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isCertsActive()
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <ShieldCheck className="mr-3 h-5 w-5" />
                CAs & Certificates
              </div>
              {certsExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>

            {certsExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/certs/authorities')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/certs/authorities')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Certification Authorities
                </div>
                <div
                  onClick={() => navigate('/certs/certificates')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/certs/certificates')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <BadgeCheck className="mr-2 h-4 w-4" />
                  Certificates
                </div>
              </div>
            )}
          </div>


          {/* IPAM Dropdown */}
          <div>
            <div
              onClick={() => toggleIpamDropdown()}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isIpamActive()
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <Globe className="mr-3 h-5 w-5" />
                IPAM
              </div>
              {ipamExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>

            {ipamExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/ipam/ip-addresses')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/ipam/ip-addresses')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Globe className="mr-2 h-4 w-4" />
                  IP Addresses
                </div>
                <div
                  onClick={() => navigate('/ipam/subnets')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/ipam/subnets')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <GitBranch className="mr-2 h-4 w-4" />
                  Subnets
                </div>
              </div>
            )}
          </div>

          

          <div
            onClick={() => navigate('/security')}
            className={`flex items-center w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
              isActive('/security') 
                ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white' 
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Security
          </div>

          
          {/* Help Dropdown */}
          <div>
            <div
              onClick={() => toggleHelpDropdown()}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md cursor-pointer ${
                isHelpActive()
                  ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center">
                <LifeBuoy className="mr-3 h-5 w-5" />
                Help
              </div>
              {helpExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>

            {helpExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <div
                  onClick={() => navigate('/help/contact-support')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/help/contact-support')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Headset className="mr-2 h-4 w-4" />
                  Contact Support
                </div>
                <div
                  onClick={() => navigate('/help/documentation')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/help/documentation')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Documentation
                </div>
                <div
                  onClick={() => navigate('/help/system-info')}
                  className={`flex items-center px-3 py-2 text-sm rounded-md cursor-pointer ${
                    isActive('/help/system-info')
                      ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Info className="mr-2 h-4 w-4" />
                  System Info
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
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
          <div onClick={() => navigate('/profile')} className="flex items-center pt-3 mt-3 border-t border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
            <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
              {user.fullName.charAt(0)}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-800 dark:text-white">{user.fullName}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{user.isAdmin ? 'Administrator' : user.role}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}