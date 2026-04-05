'use client';

import { useAuthStore } from '@/store';
import { useRouter } from 'next/navigation';
import { useEffect, ReactNode } from 'react';
import { Spinner } from '@/components/ui/Spinner';
import { Role } from '@/types';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: Role | Role[];
}

import { useHasMounted } from '@/hooks/useHasMounted';

export const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const hasMounted = useHasMounted();
  const router = useRouter();
  const { token, user } = useAuthStore();

  useEffect(() => {
    if (hasMounted && !token) {
      router.push('/login');
    }

    if (hasMounted && requiredRole && token) {
      const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
      if (user && !roles.includes(user.role)) {
        router.push('/dashboard');
      }
    }
  }, [token, user, requiredRole, router, hasMounted]);

  if (!hasMounted || !token) {
    return <Spinner fullPage />;
  }

  if (requiredRole && user) {
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!roles.includes(user.role)) {
      return <Spinner fullPage />;
    }
  }

  return <>{children}</>;
};
