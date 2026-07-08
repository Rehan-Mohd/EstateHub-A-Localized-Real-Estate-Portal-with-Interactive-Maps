import React from 'react';
import { useForm } from 'react-hook-form';
import AuthCard from '../../components/AuthCard';

export default function ResetPasswordPage() {
  const { register, handleSubmit } = useForm();
  const onSubmit = (values) => console.log(values);

  return (
    <AuthCard title="Reset password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Token</label>
          <input {...register('token')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">New password</label>
          <input type="password" {...register('password')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <button className="w-full rounded bg-blue-600 py-2 text-white">Reset password</button>
      </form>
    </AuthCard>
  );
}
