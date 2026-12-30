'use client';

import { ReactNode, useState } from 'react';
//
import { UIContext } from '@/src/contexts/ui/UIContext';

export default function UIProvider({ children }: { children: ReactNode }) {
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);

  return (
    <UIContext.Provider
      value={{
        accessibilityOpen,
        setAccessibilityOpen,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}
