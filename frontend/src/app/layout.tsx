'use client';

import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from '@/styles/theme';
import { GlobalStyles } from '@/styles/GlobalStyles';
import { StyledComponentsRegistry } from '@/styles/StyledComponentsRegistry';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

// export const metadata: Metadata = {
//   title: 'Finance Dashboard',
//   description: 'Manage your financial records with ease',
// };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider theme={theme}>
            <QueryClientProvider client={queryClient}>
              <GlobalStyles />
              {children}
            </QueryClientProvider>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
