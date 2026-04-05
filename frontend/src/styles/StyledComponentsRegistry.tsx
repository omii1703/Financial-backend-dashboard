'use client';

import React from 'react';
import { ReactNode } from 'react';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';

export function StyledComponentsRegistry({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    const sheet = new ServerStyleSheet();
    try {
      return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>;
    } finally {
      sheet.seal();
    }
  }

  return <>{children}</>;
}
