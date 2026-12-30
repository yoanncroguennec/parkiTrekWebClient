'use client';

import { useIdleTimeout } from '@/src/hooks';
// HOOKS
import IdleScreen from '../index';

export default function IdleScreenController() {
  const { timeout } = useIdleTimeout();

  return <IdleScreen timeout={timeout} initialVisible={false} />;
}
