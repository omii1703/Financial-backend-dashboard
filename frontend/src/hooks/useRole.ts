'use client';

import { useAuthStore } from '@/store';
import { Role } from '@/types';

export const useRole = () => {
  const { user } = useAuthStore();

   const canCreate = (): boolean => {
    return user?.role === Role.ADMIN || user?.role === Role.ANALYST;
  };

  const canDelete = (): boolean => {
    return user?.role === Role.ADMIN;
  };

  const canEdit = (): boolean => {
    return user?.role === Role.ADMIN || user?.role === Role.ANALYST;
  };

  const canViewRecords = (): boolean => {
    return user?.role === Role.ADMIN || user?.role === Role.ANALYST;
  };

  const canViewUsers = (): boolean => {
    return user?.role === Role.ADMIN;
  };

  const canManageRoles = (): boolean => {
    return user?.role === Role.ADMIN;
  };

  const isAdmin = (): boolean => {
    return user?.role === Role.ADMIN;
  };

  const isAnalyst = (): boolean => {
    return user?.role === Role.ANALYST;
  };

  return {
    user,
    role: user?.role,
    canCreate,
    canDelete,
    canEdit,
    canViewRecords,
    canViewUsers,
    canManageRoles,
    isAdmin,
    isAnalyst,
  };
};
