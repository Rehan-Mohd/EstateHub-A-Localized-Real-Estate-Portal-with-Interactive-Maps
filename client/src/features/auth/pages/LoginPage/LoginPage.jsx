import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AuthCard from '../../components/AuthCard';
import { login } from '../../../../shared/store/auth/authThunks';
import { loginSchema } from '../../validation/auth.schema';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
  });

  const onSubmit = async (values) => {
    try {
      await dispatch(login(values));
      navigate('/');
    } catch (err) {
      // error handled by slice
    }
  };

  return (
    <AuthCard title="Sign in">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input {...register('email')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" {...register('password')} className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Sign in</button>
        </div>
      </form>
    </AuthCard>
  );
}
