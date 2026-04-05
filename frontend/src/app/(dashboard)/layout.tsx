'use client';

import styled from 'styled-components';
import { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';

const DashboardContainer = styled.div`
  display: flex;
  height: 100vh;
  background-color: #0e0e0e;
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: 250px;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    margin-left: 0;
  }
`;

const PageContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: ${({ theme }) => theme.spacing['2xl']};
`;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <DashboardContainer>
        <Sidebar />
        <MainContent>
          <Topbar />
          <PageContent>{children}</PageContent>
        </MainContent>
      </DashboardContainer>
    </ProtectedRoute>
  );
}
