import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { clearAuthToken } from "@/lib/http";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchMe, loginRequest, logoutRequest, type User } from "@/api/auth";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const qc = useQueryClient();

  // Current user query
  const { data: me, isLoading: meLoading } = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
    retry: 0,
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      loginRequest(username, password),
    onSuccess: (user) => {
      qc.setQueryData(["me"], user);
      navigate('/');
      toast({ title: 'Success', description: 'Logged in successfully', variant: 'success' });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Login failed';
      toast({ title: 'Error', description: msg, variant: 'destructive' });
    },
  });

  const login = async (username: string, password: string) => {
    await loginMutation.mutateAsync({ username, password });
  };

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: () => logoutRequest(),
    onSettled: () => {
      // Clear token and cached queries on any result
      clearAuthToken();
      qc.removeQueries({ queryKey: ["me"], exact: false });
      // Optionally clear more caches if needed later
      navigate('/login');
      toast({ title: 'Logged out', description: 'You have been logged out successfully', variant: 'default' });
    },
  });

  const logout = async () => {
    await logoutMutation.mutateAsync();
  };

  return (
    <AuthContext.Provider value={{ user: me ?? null, loading: meLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}