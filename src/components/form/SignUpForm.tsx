import { fetcher } from '@/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ROUTES } from '@/constants';
import { signupSchema } from '@/schemas/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'wouter';
import z from 'zod';
import Message from '../Message';

type SignupFormData = z.infer<typeof signupSchema>;

interface AuthFormProps {
  onSuccess: (token: string, user: any) => void;
}

const SignUpForm: React.FC<AuthFormProps> = ({ onSuccess }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: 'all',
    reValidateMode: 'onChange',
  });
  const [, setLocation] = useLocation();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string }>({
    type: 'success',
    text: '',
  });

  const onSubmit = useCallback(async ({ name, email, password }: SignupFormData) => {
    setMessage({ type: 'error', text: '' });

    try {
      const data = await fetcher('/auth/signup', 'POST', {
        name,
        email,
        password,
      });

      if (!data['access_token'] || !data.user) {
        throw new Error(data.message || 'Sign up failed. Please check your inputs & try again.');
      }

      onSuccess(data['access_token'], data.user);
      setLocation(ROUTES.home);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setMessage({ type: 'error', text: errorMessage });
    }
  }, []);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">Sign Up</h2>

      <Message type={message.type} message={message.text} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input {...register('email')} placeholder="your@email.com" />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">
            Name <span className="text-red-500">*</span>
          </Label>
          <Input {...register('name')} placeholder="Your name" />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
            Password <span className="text-red-500">*</span>
          </Label>
          <Input type="password" {...register('password')} placeholder="Enter password" />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="confirmPassword">
            Confirm Password <span className="text-red-500">*</span>
          </Label>
          <Input type="password" {...register('confirmPassword')} placeholder="Confirm password" />
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
        </div>

        <Button type="submit" className="w-full mt-12" disabled={isSubmitting}>
          {isSubmitting ? 'Loading...' : 'Create Account'}
        </Button>
      </form>

      <div className="flex justify-center items-center gap-1 mt-6 text-center text-sm text-gray-600">
        Already have an account?{' '}
        <button
          onClick={() => setLocation(ROUTES.login)}
          className="text-indigo-600 font-semibold hover:text-indigo-800 cursor-pointer"
          disabled={isSubmitting}
        >
          Sign In
        </button>
      </div>
    </div>
  );
};

export default SignUpForm;
