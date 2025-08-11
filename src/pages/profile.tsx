import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Layout } from '../components/Layout';

interface ProfileFormInputs {
  name: string;
  email: string;
}

const ProfilePage: React.FC = () => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<ProfileFormInputs>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch user data and set form values
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/user/profile');
        const data = await response.json();
        setValue('name', data.name);
        setValue('email', data.email);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [setValue]);

  const onSubmit = async (data: ProfileFormInputs) => {
    setLoading(true);
    try {
      // API call to update profile
      await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      alert('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="flex justify-center items-center min-h-screen">
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md w-full max-w-sm">
          <h1 className="text-2xl mb-4">Profile</h1>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Name</label>
            <input {...register('name', { required: 'Name is required' })} type="text" className="border p-2 w-full" disabled={loading} />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Email</label>
            <input {...register('email', { required: 'Email is required' })} type="email" className="border p-2 w-full" disabled={loading} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full" disabled={loading}>Update Profile</button>
        </form>
      </div>
    </Layout>
  );
};

export default ProfilePage;
