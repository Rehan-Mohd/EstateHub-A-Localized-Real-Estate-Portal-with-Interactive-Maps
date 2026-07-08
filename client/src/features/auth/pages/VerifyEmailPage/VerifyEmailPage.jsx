import React from 'react';
import { useSearchParams } from 'react-router-dom';
import AuthCard from '../../components/AuthCard';

export default function VerifyEmailPage() {
  const [params] = useSearchParams();
  const token = params.get('token');

  return (
    <AuthCard title="Verify email">
      <p className="text-slate-600">We will verify your email address using the provided token.</p>
      {token && <p className="mt-3 break-all text-sm text-slate-500">Token: {token}</p>}
    </AuthCard>
  );
}
