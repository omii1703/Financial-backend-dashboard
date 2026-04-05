'use client';

import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import { usersApi } from '@/lib/users.api';
import { UserTable } from '@/components/users/UserTable';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { Role, User } from '@/types';
import { Spinner } from '@/components/ui/Spinner';
import { useState } from 'react';
import Link from 'next/link';

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSize['3xl']};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  color: ${({ theme }) => theme.colors.text.primary};
`;

export default function UsersPage() {
  const { data: usersData, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: usersApi.getUsers,
  });

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    // In a real app, you'd navigate to user detail page
    console.log('View user details:', user);
  };

  return (
    <ProtectedRoute requiredRole={Role.ADMIN}>
      <>
        <PageTitle>Users Management</PageTitle>
        <UserTable
          users={usersData?.users || []}
          isLoading={isLoading}
          onViewDetails={handleViewDetails}
        />

        {selectedUser && (
          <div style={{ marginTop: '2rem' }}>
            <Link href={`/users/${selectedUser.id}`}>
              <button style={{ color: '#6366f1', textDecoration: 'underline' }}>
                View Details
              </button>
            </Link>
          </div>
        )}
      </>
    </ProtectedRoute>
  );
}
