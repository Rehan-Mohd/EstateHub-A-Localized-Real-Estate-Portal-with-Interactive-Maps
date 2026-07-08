import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AuthCard from '../../components/AuthCard';
import { register as registerAction } from '../../../../shared/store/auth/authThunks';
import { registerSchema } from '../../validation/auth.schema';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
  });

  const onSubmit = async (values) => {
    try {
      await dispatch(registerAction(values));
      navigate('/');
    } catch (err) {
      // handled in slice
    }
  };

  return (
    <AuthCard title="Create account">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">First name</label>
          <input {...register('firstName')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Last name</label>
          <input {...register('lastName')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input {...register('email')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" {...register('password')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Create account</button>
        </div>
      </form>
    </AuthCard>
  );
}
