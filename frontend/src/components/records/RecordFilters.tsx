'use client';

import styled from 'styled-components';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { RecordsQueryParams, RecordType } from '@/types';
import { useState } from 'react';

const FilterContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ButtonWrapper = styled.div`
  grid-column: 1 / -1;
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  justify-content: flex-end;
`;

interface RecordFiltersProps {
  onFilterChange: (filters: RecordsQueryParams) => void;
}

export const RecordFilters = ({ onFilterChange }: RecordFiltersProps) => {
  const [filters, setFilters] = useState<RecordsQueryParams>({
    page: 1,
    limit: 10,
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: name === 'page' || name === 'limit' ? parseInt(value) : value,
    }));
  };

  const handleApplyFilters = () => {
    onFilterChange(filters);
  };

  const handleReset = () => {
    const resetFilters: RecordsQueryParams = {
      page: 1,
      limit: 10,
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <FilterContainer>
      <Input
        label="Start Date"
        type="date"
        name="startDate"
        value={filters.startDate || ''}
        onChange={handleChange}
      />

      <Input
        label="End Date"
        type="date"
        name="endDate"
        value={filters.endDate || ''}
        onChange={handleChange}
      />

      <Select
        label="Type"
        name="type"
        value={filters.type || ''}
        onChange={handleChange}
        options={[
          { label: 'All Types', value: '' },
          { label: 'Income', value: RecordType.INCOME },
          { label: 'Expense', value: RecordType.EXPENSE },
          { label: 'Transfer', value: RecordType.TRANSFER },
        ]}
      />

      <Input
        label="Category ID"
        type="text"
        name="categoryId"
        placeholder="Filter by category ID..."
        value={filters.categoryId || ''}
        onChange={handleChange}
      />

      <ButtonWrapper>
        <Button variant="secondary" onClick={handleReset} type="button">
          Reset
        </Button>
        <Button onClick={handleApplyFilters} type="button">
          Apply Filters
        </Button>
      </ButtonWrapper>
    </FilterContainer>
  );
};
