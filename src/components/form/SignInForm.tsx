import { fetcher } from '@/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/constants';
import { signinSchema } from '@/schemas/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'wouter';
import z from 'zod';
import Message from '../Message';

type SigninFormData = z.infer<typeof signinSchema>;

interface SignInFormProps {
  onSuccess: (token: string, user: UserData) => void;
}

const SignInForm: React.FC<SignInFormProps> = ({ onSuccess }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
    mode: 'all',
    reValidateMode: 'onChange',
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string }>({
    type: 'success',
    text: '',
  });
  const [, setLocation] = useLocation();

  const onSubmit = async ({ email, password }: SigninFormData) => {
    setMessage({ type: 'success', text: '' });

    try {
      const data = await fetcher(`/auth/signin`, 'POST', { email, password });

      if (!data['access_token'] || !data.user) {
        throw new Error(data.message || 'Login failed. Please check your credentials & try again.');
      }

      onSuccess(data['access_token'], data.user);
      setLocation(ROUTES.home);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setMessage({ type: 'error', text: errorMessage });
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">Sign In</h2>

      <Message type={message.type} message={message.text} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <Input {...register('email')} placeholder="you@example.com" />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-500">*</span>
          </label>
          <Input type="password" {...register('password')} placeholder="Your password" />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        <Button type="submit" className="w-full mt-6" disabled={isSubmitting}>
          {isSubmitting ? 'Loading...' : 'Log in'}
        </Button>
      </form>

      <div className="mt-6 text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <button
          onClick={() => setLocation(ROUTES.signup)}
          className="text-indigo-600 font-semibold hover:text-indigo-800 transition duration-150 cursor-pointer"
          disabled={isSubmitting}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default SignInForm;
