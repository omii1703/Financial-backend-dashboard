'use client';

import styled from 'styled-components';
import { RecordForm } from '@/components/records/RecordForm';
import { useRecord, useUpdateRecord } from '@/hooks/useRecords';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Spinner } from '@/components/ui/Spinner';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { Role } from '@/types';

const PageContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.fontWeight.extraBold};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  color: ${({ theme }) => theme.colors.text.primary};
  letter-spacing: -0.01em;
`;

const FormCard = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceContainer};
  background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%);
  border: 1px solid rgba(242, 202, 80, 0.05);
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: ${({ theme }) => theme.spacing['3xl']};
  box-shadow: ${({ theme }) => theme.shadow.xl};
`;

const ErrorMessage = styled.div`
  background-color: #fee2e2;
  color: #991b1b;
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.fontSize.sm};
`;

interface EditRecordPageProps {
  params: {
    id: string;
  };
}

export default function EditRecordPage({ params }: EditRecordPageProps) {
  const router = useRouter();
  const { data: record, isLoading } = useRecord(params.id);
  const { mutateAsync: updateRecord, isPending } = useUpdateRecord(params.id);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (data: any): Promise<void> => {
    try {
      console.log('[DEBUG] Calling updateRecord with data:', data);
      await updateRecord(data);
      console.log('[DEBUG] Update successful, navigating...');
      router.push('/records');
    } catch (err: any) {
      console.error('[DEBUG] Update submission caught error:', err);
      const message = err.response?.data?.message || err.message || 'Failed to update record';
      setErrorMessage(message);
      // We don't re-throw here so the form component can finish its handling
    }
  };

  if (isLoading) return <Spinner fullPage />;

  if (!record) {
    return (
      <PageContainer>
        <ErrorMessage>Record not found</ErrorMessage>
      </PageContainer>
    );
  }

  return (
    <ProtectedRoute requiredRole={[Role.ADMIN, Role.ANALYST]}>
      <PageContainer>
        <PageTitle>Edit Record</PageTitle>

        <FormCard>
          {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
          <RecordForm
            record={record}
            onSubmit={handleSubmit}
            isLoading={isPending}
            onCancel={() => router.push('/records')}
          />
        </FormCard>
      </PageContainer>
    </ProtectedRoute>
  );
}
