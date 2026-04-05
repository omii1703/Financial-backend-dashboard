'use client';

import styled from 'styled-components';
import { RecordForm } from '@/components/records/RecordForm';
import { useCreateRecord } from '@/hooks/useRecords';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const PageContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSize['2xl']};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const FormCard = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing['2xl']};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;

const ErrorMessage = styled.div`
  background-color: #fee2e2;
  color: #991b1b;
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.fontSize.sm};
`;

export default function NewRecordPage() {
  const router = useRouter();
  const { mutate: createRecord, isPending, isError, error } = useCreateRecord();
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (data: any): Promise<void> => {
    return new Promise((resolve) => {
      createRecord(data, {
        onSuccess: () => {
          router.push('/records');
          resolve(undefined);
        },
        onError: (err: any) => {
          const message = err.response?.data?.message || 'Failed to create record';
          setErrorMessage(message);
          resolve(undefined);
        },
      });
    });
  };

  return (
    <PageContainer>
      <PageTitle>Create New Record</PageTitle>

      <FormCard>
        {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
        <RecordForm
          onSubmit={handleSubmit}
          isLoading={isPending}
          onCancel={() => router.push('/records')}
        />
      </FormCard>
    </PageContainer>
  );
}
