'use client';

import styled from 'styled-components';
import { useState, useEffect } from 'react';
import { RecordTable } from '@/components/records/RecordTable';
import { RecordFilters } from '@/components/records/RecordFilters';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useRecords, useDeleteRecord } from '@/hooks/useRecords';
import { useRole } from '@/hooks/useRole';
import { RecordsQueryParams, Record } from '@/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Spinner } from '@/components/ui/Spinner';

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};

  h1 {
    font-size: ${({ theme }) => theme.fontSize['3xl']};
    margin: 0;
  }
`;

const DeleteConfirmModal = styled.div`
  p {
    margin: ${({ theme }) => theme.spacing.lg} 0;
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

const ModalButtons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  justify-content: flex-end;

  button {
    &.cancel {
      background: none;
      border: 1px solid ${({ theme }) => theme.colors.border};
      color: ${({ theme }) => theme.colors.text.primary};
      padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
      border-radius: ${({ theme }) => theme.borderRadius.md};
      cursor: pointer;
      font-weight: ${({ theme }) => theme.fontWeight.semibold};
      transition: all 0.2s ease;

      &:hover {
        background-color: ${({ theme }) => theme.colors.light};
      }
    }

    &.delete {
      background-color: ${({ theme }) => theme.colors.danger};
      color: white;
      padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
      border: none;
      border-radius: ${({ theme }) => theme.borderRadius.md};
      cursor: pointer;
      font-weight: ${({ theme }) => theme.fontWeight.semibold};
      transition: all 0.2s ease;

      &:hover {
        opacity: 0.9;
      }
    }
  }
`;

export default function RecordsPage() {
  const [filters, setFilters] = useState<RecordsQueryParams>({
    page: 1,
    limit: 10,
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<Record | null>(null);

  const { data: records, isLoading } = useRecords(filters);
  const { mutate: deleteRecord, isPending: isDeleting } = useDeleteRecord(recordToDelete?.id || '');
  const { canCreate, canDelete, canEdit } = useRole();
  const router = useRouter();

  const handleFilterChange = (newFilters: RecordsQueryParams) => {
    setFilters(newFilters);
  };

  const handleDeleteClick = (record: Record) => {
    setRecordToDelete(record);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (recordToDelete) {
      deleteRecord(undefined, {
        onSuccess: () => {
          setIsDeleteModalOpen(false);
          setRecordToDelete(null);
        },
      });
    }
  };

  return (
    <>
      <PageHeader>
        <h1>Financial Records</h1>
        {canCreate() && (
          <Link href="/records/new">
            <Button variant="primary">+ New Record</Button>
          </Link>
        )}
      </PageHeader>

      <RecordFilters onFilterChange={handleFilterChange} />

      <RecordTable
        records={records?.records || []}
        isLoading={isLoading}
        onDelete={canDelete() ? handleDeleteClick : undefined}
        onEdit={canEdit() ? (record) => {
          router.push(`/records/${record.id}/edit`);
        } : undefined}
      />

      <Modal
        isOpen={isDeleteModalOpen}
        title="Delete Record"
        onClose={() => setIsDeleteModalOpen(false)}
        footer={
          <ModalButtons>
            <button className="cancel" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </button>
            <button className="delete" onClick={handleConfirmDelete} disabled={isDeleting}>
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </ModalButtons>
        }
      >
        <DeleteConfirmModal>
          <p>Are you sure you want to delete this record? This action cannot be undone.</p>
          {recordToDelete && (
            <p>
              <strong>{recordToDelete.category?.name || 'Unknown Category'}</strong> - ${Math.abs(recordToDelete.amount).toFixed(2)}
            </p>
          )}
        </DeleteConfirmModal>
      </Modal>
    </>
  );
}
