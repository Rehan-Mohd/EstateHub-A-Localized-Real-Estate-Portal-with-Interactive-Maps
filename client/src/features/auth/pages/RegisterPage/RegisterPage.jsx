import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import AuthCard from '../../components/AuthCard';
import { register as registerAction } from '../../../../shared/store/auth/authThunks';
import { registerSchema } from '../../validation/auth.schema';
import { Mail, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error: authError, loading: authLoading } = useSelector((state) => state.auth);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
  });

  const onSubmit = async (values) => {
    try {
      await dispatch(registerAction(values));
      navigate('/dashboard');
    } catch (err) {
      // handled in slice
    }
  };

  return (
    <AuthCard title="Create account">
      <p className="text-center text-xs text-slate-500 -mt-4 mb-6">Join EstateHub today to explore and list properties</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {authError && (
          <div className="flex gap-2 rounded-xl bg-red-50 p-3.5 text-xs text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
            <span>{authError}</span>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">First name</label>
            <div className="relative">
              <User className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                {...register('firstName')}
                placeholder="John"
                className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            {errors.firstName && (
              <p className="mt-1 text-2xs text-red-500">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Last name</label>
            <div className="relative">
              <User className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                {...register('lastName')}
                placeholder="Doe"
                className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            {errors.lastName && (
              <p className="mt-1 text-2xs text-red-500">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
          <div className="relative">
            <Mail className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              {...register('email')}
              placeholder="john.doe@example.com"
              className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-2xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Password</label>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>
          {errors.password && (
            <p className="mt-1 text-2xs text-red-500">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={authLoading}
          className="w-full mt-2 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white shadow-md transition hover:bg-blue-500 active:scale-95 disabled:opacity-60 flex items-center justify-center gap-1.5"
        >
          {authLoading ? 'Creating Account…' : 'Register Account'}
          {!authLoading && <ArrowRight className="h-3.5 w-3.5" />}
        </button>

        <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-500">
          Already have an account?{' '}
          <Link to="/auth/login" className="font-semibold text-blue-600 hover:text-blue-700">
            Sign in
          </Link>
        </div>
      </form>
    </AuthCard>
  );
}
