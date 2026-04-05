'use client';

import { useAuthStore } from '@/store';
import { authApi } from '@/lib/auth.api';
import { User, Role } from '@/types';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export const useAuth = () => {
  const router = useRouter();
  const { token, user, setToken, setUser, logout, isAuthenticated, hasRole } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  // Fetch user data after token is available
  useEffect(() => {
    const fetchUser = async () => {
      if (token && !user) {
        try {
          const userData = await authApi.getCurrentUser();
          setUser(userData);
        } catch (error) {
          console.error('Failed to fetch user:', error);
          setToken(null);
          router.push('/login');
        }
      }
    };

    fetchUser();
  }, [token, user, setToken, setUser, router]);

  const handleLogin = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      try {
        const response = await authApi.login(email, password);
        setToken(response.token);
        // User will be fetched by the useEffect above
        router.push('/dashboard');
        return response;
      } catch (error) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [setToken, router]
  );

  const handleRegister = useCallback(
    async (email: string, name: string, password: string) => {
      setIsLoading(true);
      try {
        const response = await authApi.register(email, name, password);
        setToken(response.token);
        // User will be fetched by the useEffect above
        router.push('/dashboard');
        return response;
      } catch (error) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [setToken, router]
  );

  const handleLogout = useCallback(() => {
    logout();
    router.push('/login');
  }, [logout, router]);

  return {
    token,
    user,
    isLoading,
    isAuthenticated: isAuthenticated(),
    hasRole,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    setUser,
  };
};
