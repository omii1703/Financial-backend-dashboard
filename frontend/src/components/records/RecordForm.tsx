'use client';

import styled from 'styled-components';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button, ButtonVariant } from '@/components/ui/Button';
import { RecordType, Record as AppRecord, CreateRecordRequest, UpdateRecordRequest } from '@/types';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { categoriesApi, Category } from '@/lib/categories.api';

const FormContainer = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const FullWidthField = styled.div`
  grid-column: 1 / -1;
`;

const ButtonGroup = styled.div`
  grid-column: 1 / -1;
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  justify-content: flex-end;
`;

interface RecordFormProps {
  onSubmit: (data: CreateRecordRequest | UpdateRecordRequest) => Promise<void>;
  record?: AppRecord;
  isLoading?: boolean;
  onCancel?: () => void;
}

export const RecordForm = ({ onSubmit, record, isLoading, onCancel }: RecordFormProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [formData, setFormData] = useState<CreateRecordRequest>({
    amount: record?.amount || 0,
    type: record?.type || RecordType.EXPENSE,
    categoryId: record?.categoryId || '',
    description: record?.description || '',
    date: record?.date ? format(new Date(record.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoriesApi.getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }
    if (!formData.categoryId.trim()) {
      newErrors.categoryId = 'Category is required';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log('[DEBUG] Form Data before validation:', formData);

    if (!validateForm()) {
      console.warn('[DEBUG] Validation failed:', errors);
      return;
    }

    try {
      console.log('[DEBUG] Submitting to parent component...');
      await onSubmit(formData);
    } catch (error) {
      console.error('[DEBUG] Form submission error caught in form:', error);
    }
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === 'amount' ? (value === '' ? 0 : parseFloat(value)) : value,
    }));

    if (errors[name]) {
      setErrors((prev: typeof errors) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const categoryOptions = categories.map((cat) => ({
    label: cat.name,
    value: cat.id,
  }));

  return (
    <FormContainer onSubmit={handleSubmit}>
      <Select
        label="Type"
        name="type"
        value={formData.type}
        onChange={handleChange}
        options={[
          { label: 'Income', value: RecordType.INCOME },
          { label: 'Expense', value: RecordType.EXPENSE },
          { label: 'Transfer', value: RecordType.TRANSFER },
        ]}
      />

      <Input
        label="Amount"
        type="number"
        name="amount"
        step="0.01"
        min="0"
        value={formData.amount}
        onChange={handleChange}
        error={errors.amount}
        placeholder="0.00"
      />

      <Select
        label="Category"
        name="categoryId"
        value={formData.categoryId}
        onChange={handleChange}
        error={errors.categoryId}
        disabled={categoriesLoading}
        options={
          categoriesLoading
            ? [{ label: 'Loading categories...', value: '' }]
            : [
                { label: 'Select a category', value: '' },
                ...categoryOptions,
              ]
        }
      />

      <Input
        label="Date"
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        error={errors.date}
      />

      <FullWidthField>
        <Input
          label="Description"
          as="textarea"
          name="description"
          value={formData.description}
          onChange={handleChange}
          error={errors.description}
          placeholder="Enter description (optional)"
          style={{ minHeight: '100px', resize: 'vertical' }}
        />
      </FullWidthField>

      <ButtonGroup>
        {onCancel && (
          <Button variant={ButtonVariant.Secondary} onClick={onCancel} type="button">
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isLoading || categoriesLoading}>
          {record ? 'Update' : 'Create'} Record
        </Button>
      </ButtonGroup>
    </FormContainer>
  );
};
