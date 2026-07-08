import React from 'react';
import { useForm } from 'react-hook-form';
import AuthCard from '../../components/AuthCard';

export default function ForgotPasswordPage() {
  const { register, handleSubmit } = useForm();
  const onSubmit = (values) => console.log(values);

  return (
    <AuthCard title="Forgot password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input {...register('email')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <button className="w-full rounded bg-blue-600 py-2 text-white">Send reset link</button>
      </form>
    </AuthCard>
  );
}
