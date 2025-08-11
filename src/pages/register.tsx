import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Layout } from '../components/Layout';

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
}

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormInputs>();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (data: RegisterFormInputs) => {
    setLoading(true);
    try {
      // API call to register
      await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      router.push('/login');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="flex justify-center items-center min-h-screen">
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md w-full max-w-sm">
          <h1 className="text-2xl mb-4">Register</h1>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Name</label>
            <input {...register('name', { required: 'Name is required' })} type="text" className="border p-2 w-full" />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Email</label>
            <input {...register('email', { required: 'Email is required' })} type="email" className="border p-2 w-full" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Password</label>
            <input {...register('password', { required: 'Password is required' })} type="password" className="border p-2 w-full" />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>
          <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full" disabled={loading}>Register</button>
        </form>
      </div>
    </Layout>
  );
};

export default RegisterPage;
