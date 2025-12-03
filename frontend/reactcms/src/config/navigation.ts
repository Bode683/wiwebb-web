import {
  LayoutDashboard,
  Building2,
  Wifi,
  Users,
  CreditCard,
  Shield,
  BarChart3,
  Settings,
  CreditCard as PaymentIcon,
  Package,
  ShoppingCart,
  UserPlus,
  GitBranch,
  FileText,
  Activity,
  Server,
  ScrollText,
  ShieldCheck,
  BadgeCheck,
  Globe,
  LifeBuoy,
  Headset,
  BookOpen,
  Info,
  Wallet,
  Layers,
  type LucideIcon
} from "lucide-react";

// User interface for role-based visibility
export interface User {
  role: string;
  permissions?: string[];
}

// Navigation item interface
export interface NavigationItem {
  id: string;
  label: string;
  to: string;
  icon: string;
  enabled: boolean;
  hidden: boolean;
  visibleIf: (user: User) => boolean;
  isActive: (pathname: string) => boolean;
}

// Navigation group interface
export interface NavigationGroup {
  items: NavigationItem[];
}

// Navigation section interface
export interface NavigationSection {
  id: string;
  type: 'single' | 'group';
  label: string;
  icon: string;
  to?: string;
  group?: NavigationGroup;
  enabled: boolean;
  hidden: boolean;
  visibleIf: (user: User) => boolean;
  isActive: (pathname: string) => boolean;
}

// Icon registry
const iconRegistry: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  building: Building2,
  wifi: Wifi,
  users: Users,
  credit_card: CreditCard,
  shield: Shield,
  bar_chart: BarChart3,
  settings: Settings,
  payment: PaymentIcon,
  package: Package,
  shopping_cart: ShoppingCart,
  user_plus: UserPlus,
  git_branch: GitBranch,
  file_text: FileText,
  activity: Activity,
  server: Server,
  scroll_text: ScrollText,
  shield_check: ShieldCheck,
  badge_check: BadgeCheck,
  globe: Globe,
  life_buoy: LifeBuoy,
  headset: Headset,
  book_open: BookOpen,
  info: Info,
  wallet: Wallet,
  layers: Layers,
};

// Helper function to get icon component
export const getIcon = (iconName: string): LucideIcon => {
  return iconRegistry[iconName] || LayoutDashboard;
};

// Role-based visibility predicates
const isVisible = {
  all: () => true,
  admin: (user: User) => user.role === 'admin',
  user: (user: User) => user.role === 'user' || user.role === 'admin',
};

// Navigation configuration
export const navigationConfig: NavigationSection[] = [
  // Dashboard
  {
    id: 'dashboard',
    type: 'single',
    label: 'Dashboard',
    icon: 'dashboard',
    to: '/',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname === '/',
  },

  // VPN
  {
    id: 'vpn',
    type: 'group',
    label: 'VPN',
    icon: 'shield',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/vpn'),
    group: {
      items: [
        {
          id: 'vpn_client',
          label: 'Client',
          to: '/vpn/client',
          icon: 'user_plus',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/vpn/client'),
        },
        {
          id: 'vpn_site_to_site',
          label: 'Site-to-site',
          to: '/vpn/site-to-site',
          icon: 'git_branch',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/vpn/site-to-site'),
        },
      ],
    },
  },

  // Groups & Organizations
  {
    id: 'organizations',
    type: 'group',
    label: 'Groups & Organizations',
    icon: 'building',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) =>
      pathname.startsWith('/organizations') || pathname === '/users' || pathname === '/tenants',
    group: {
      items: [
        {
          id: 'organizations_root',
          label: 'Organizations',
          to: '/organizations',
          icon: 'building',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/organizations') && pathname === '/organizations',
        },
        {
          id: 'groups_permissions',
          label: 'Groups & Permissions',
          to: '/organizations/groups-permissions',
          icon: 'shield',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/organizations/groups-permissions'),
        },
        {
          id: 'organization_users',
          label: 'Organization Users',
          to: '/organizations/users',
          icon: 'users',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/organizations/users'),
        },
        {
          id: 'users',
          label: 'Users',
          to: '/users',
          icon: 'users',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname === '/users',
        },
        {
          id: 'tenants',
          label: 'Tenants',
          to: '/tenants',
          icon: 'building',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname === '/tenants',
        },
      ],
    },
  },

  // Monitoring
  {
    id: 'monitoring',
    type: 'group',
    label: 'Monitoring',
    icon: 'bar_chart',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/monitoring'),
    group: {
      items: [
        {
          id: 'monitoring_hotspots',
          label: 'Hotspots',
          to: '/monitoring/hotspots',
          icon: 'wifi',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/monitoring/hotspots'),
        },
        {
          id: 'monitoring_reports',
          label: 'Reports',
          to: '/monitoring/reports',
          icon: 'bar_chart',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/monitoring/reports'),
        },
      ],
    },
  },

  // Subscriptions (with Billing inside)
  {
    id: 'subscriptions',
    type: 'group',
    label: 'Subscriptions',
    icon: 'wallet',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/subscriptions') || pathname === '/billing',
    group: {
      items: [
        {
          id: 'plans',
          label: 'Plans',
          to: '/subscriptions/plans',
          icon: 'layers',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/subscriptions/plans'),
        },
        {
          id: 'billing',
          label: 'Billing',
          to: '/billing',
          icon: 'credit_card',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname === '/billing',
        },
        {
          id: 'payments',
          label: 'Payments',
          to: '/subscriptions/payments',
          icon: 'payment',
          enabled: true,
          hidden: false,
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/subscriptions/payments'),
        },
        {
          id: 'orders',
          label: 'Orders',
          to: '/subscriptions/orders',
          icon: 'shopping_cart',
          enabled: true,
          hidden: true, // Hidden as requested
          visibleIf: isVisible.all,
          isActive: (pathname: string) => pathname.startsWith('/subscriptions/orders'),
        },
      ],
    },
  },

  // RADIUS
  {
    id: 'radius',
    type: 'group',
    label: 'RADIUS',
    icon: 'wifi',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/radius'),
    group: {
      items: [
        { id: 'radius_users', label: 'Users', to: '/radius/users', icon: 'users', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/radius/users') },
        { id: 'radius_groups', label: 'Groups', to: '/radius/groups', icon: 'shield', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/radius/groups') },
        { id: 'radius_accounting', label: 'Accounting', to: '/radius/accounting', icon: 'file_text', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/radius/accounting') },
        { id: 'radius_active_sessions', label: 'Active Sessions', to: '/radius/active-sessions', icon: 'activity', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/radius/active-sessions') },
        { id: 'radius_nas_devices', label: 'NAS Devices', to: '/radius/nas-devices', icon: 'server', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/radius/nas-devices') },
        { id: 'radius_batch_user_creation', label: 'Batch User Creation', to: '/radius/batch-user-creation', icon: 'user_plus', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/radius/batch-user-creation') },
        { id: 'radius_post_auth_log', label: 'Post Auth Log', to: '/radius/post-auth-log', icon: 'scroll_text', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/radius/post-auth-log') },
      ],
    },
  },

  // CAs & Certificates
  {
    id: 'certs',
    type: 'group',
    label: 'CAs & Certificates',
    icon: 'shield_check',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/certs'),
    group: {
      items: [
        { id: 'cert_authorities', label: 'Certification Authorities', to: '/certs/authorities', icon: 'shield_check', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/certs/authorities') },
        { id: 'cert_certificates', label: 'Certificates', to: '/certs/certificates', icon: 'badge_check', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/certs/certificates') },
      ],
    },
  },

  // IPAM
  {
    id: 'ipam',
    type: 'group',
    label: 'IPAM',
    icon: 'globe',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/ipam'),
    group: {
      items: [
        { id: 'ip_addresses', label: 'IP Addresses', to: '/ipam/ip-addresses', icon: 'globe', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/ipam/ip-addresses') },
        { id: 'subnets', label: 'Subnets', to: '/ipam/subnets', icon: 'git_branch', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/ipam/subnets') },
      ],
    },
  },

  // Security
  {
    id: 'security',
    type: 'single',
    label: 'Security',
    icon: 'shield',
    to: '/security',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/security'),
  },

  // Help
  {
    id: 'help',
    type: 'group',
    label: 'Help',
    icon: 'life_buoy',
    enabled: true,
    hidden: false,
    visibleIf: isVisible.all,
    isActive: (pathname: string) => pathname.startsWith('/help'),
    group: {
      items: [
        { id: 'contact_support', label: 'Contact Support', to: '/help/contact-support', icon: 'headset', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/help/contact-support') },
        { id: 'documentation', label: 'Documentation', to: '/help/documentation', icon: 'book_open', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/help/documentation') },
        { id: 'system_info', label: 'System Info', to: '/help/system-info', icon: 'info', enabled: true, hidden: false, visibleIf: isVisible.all, isActive: (p: string) => p.startsWith('/help/system-info') },
      ],
    },
  },
];

// Helper functions
export const getVisibleSections = (user: User): NavigationSection[] => {
  return navigationConfig.filter(section => 
    section.enabled && 
    !section.hidden && 
    section.visibleIf(user)
  );
};

export const getVisibleItems = (group: NavigationGroup, user: User): NavigationItem[] => {
  return group.items.filter(item => 
    item.enabled && 
    !item.hidden && 
    item.visibleIf(user)
  );
};