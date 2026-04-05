'use client';

import styled from 'styled-components';
import { usersApi } from '@/lib/users.api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Badge } from '@/components/ui/Badge';
import { RoleSelector } from '@/components/users/RoleSelector';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { Role } from '@/types';
import { Spinner } from '@/components/ui/Spinner';

const Container = styled.div`
  max-width: 600px;
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSize['2xl']};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const UserCard = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;

const UserField = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  label {
    display: block;
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: ${({ theme }) => theme.fontSize.sm};
  }

  div {
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
    background-color: ${({ theme }) => theme.colors.light};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

const RoleFieldWrapper = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  label {
    display: block;
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: ${({ theme }) => theme.fontSize.sm};
  }
`;

interface UserDetailPageProps {
  params: {
    id: string;
  };
}

export default function UserDetailPage({ params }: UserDetailPageProps) {
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useQuery({
    queryKey: ['user', params.id],
    queryFn: () => usersApi.getUserById(params.id),
  });

  const { mutate: updateRole, isPending } = useMutation({
    mutationFn: (role: string) => usersApi.updateUserRole(params.id, { role }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', params.id] });
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  if (isLoading) return <Spinner fullPage />;

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <ProtectedRoute requiredRole={Role.ADMIN}>
      <Container>
        <PageTitle>User Details</PageTitle>

        <UserCard>
          <UserField>
            <label>Name</label>
            <div>{user.name}</div>
          </UserField>

          <UserField>
            <label>Email</label>
            <div>{user.email}</div>
          </UserField>

          <RoleFieldWrapper>
            <label>Role</label>
            <RoleSelector
              value={user.role}
              onChange={(role) => updateRole(role)}
              disabled={isPending}
            />
          </RoleFieldWrapper>

          <UserField>
            <label>Created At</label>
            <div>{new Date(user.createdAt).toLocaleDateString()}</div>
          </UserField>

          <UserField>
            <label>Last Updated</label>
            <div>{new Date(user.updatedAt).toLocaleDateString()}</div>
          </UserField>
        </UserCard>
      </Container>
    </ProtectedRoute>
  );
}
