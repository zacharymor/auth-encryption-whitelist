import { Suspense } from 'react';
import AccessDeniedClient from './AccessDeniedClient';

export default function AccessDeniedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-center">Loading…</div>}>
      <AccessDeniedClient />
    </Suspense>
  );
}
