import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";

import Dashboard from "@/pages/Dashboard";
import Tenants from "@/pages/organizations/Tenants";
import Hotspots from "@/pages/monitoring/Hotspots";
import Users from "@/pages/organizations/Users";
import Billing from "@/pages/subscriptions/Billing";
import Security from "@/pages/Security";
import Reports from "@/pages/monitoring/Reports";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Organizations from "@/pages/organizations/Organizations";
import RadiusUsers from "@/pages/radius/Users";
import RadiusGroups from "@/pages/radius/Groups";
import RadiusAccounting from "@/pages/radius/Accounting";
import RadiusActiveSessions from "@/pages/radius/ActiveSessions";
import RadiusNasDevices from "@/pages/radius/NasDevices";
import RadiusBatchUserCreation from "@/pages/radius/BatchUserCreation";
import RadiusPostAuthLog from "@/pages/radius/PostAuthLog";
import GroupsPermissions from "@/pages/organizations/GroupsPermissions";
import OrganizationUsers from "@/pages/organizations/OrganizationUsers";
import Authorities from "@/pages/certs/Authorities";
import Certificates from "@/pages/certs/Certificates";
import IpAddresses from "@/pages/ipam/IpAddresses";
import Subnets from "@/pages/ipam/Subnets";
import ContactSupport from "@/pages/help/ContactSupport";
import Documentation from "@/pages/help/Documentation";
import SystemInfo from "@/pages/help/SystemInfo";
import Plans from "@/pages/subscriptions/Plans";
import Orders from "@/pages/subscriptions/Orders";
import Payments from "@/pages/subscriptions/Payments";
import PaymentSuccess from "@/pages/payment/Success";
import PaymentFailure from "@/pages/payment/Failure";
import Profile from "@/pages/Profile";
import Settings from "@/pages/Settings";
import VpnClient from "@/pages/vpn/Client";
import VpnSiteToSite from "@/pages/vpn/SiteToSite";
import NotFound from "@/pages/not-found";
import MainLayout from "@/layouts/MainLayout";
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from '@/lib/queryClient';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Router>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Dashboard />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/organizations"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Organizations />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/organizations/groups-permissions"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <GroupsPermissions />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/organizations/users"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <OrganizationUsers />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/tenants"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Tenants />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/monitoring/hotspots"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Hotspots />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/users"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Users />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/billing"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Billing />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/security"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Security />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/monitoring/reports"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Reports />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            {/* VPN */}
            <Route
              path="/vpn/client"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <VpnClient />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/vpn/site-to-site"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <VpnSiteToSite />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/certs/authorities"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Authorities />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/certs/certificates"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Certificates />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/ipam/ip-addresses"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <IpAddresses />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/ipam/subnets"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Subnets />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/help/contact-support"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <ContactSupport />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/help/documentation"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Documentation />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/help/system-info"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <SystemInfo />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/subscriptions/plans"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Plans />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/subscriptions/orders"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Orders />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/subscriptions/payments"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Payments />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            {/* Payment redirect landings */}
            <Route
              path="/payments/:id/success"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <PaymentSuccess />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/payments/:id/failure"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <PaymentFailure />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/radius/users"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <RadiusUsers />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/radius/groups"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <RadiusGroups />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/radius/accounting"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <RadiusAccounting />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/radius/active-sessions"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <RadiusActiveSessions />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/radius/nas-devices"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <RadiusNasDevices />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/radius/batch-user-creation"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <RadiusBatchUserCreation />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/radius/post-auth-log"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <RadiusPostAuthLog />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Profile />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Settings />
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            {/* Fallback to 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Toaster />
        </AuthProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </Router>
  );
}

function App() {
  return <AppRoutes />;
}

export default App;