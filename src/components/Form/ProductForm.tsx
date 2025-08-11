import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

interface ProductFormInputs {
  name: string;
  price: number;
  description: string;
  status: string;
}

const schema = yup.object({
  name: yup.string().required('Product name is required'),
  price: yup.number().positive('Price must be a positive number').required('Price is required'),
  description: yup.string().required('Description is required'),
  status: yup.string().oneOf(['available', 'unavailable'], 'Invalid status').required('Status is required')
}).required();

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Simulate API call
      console.log('Submitting product:', data);
      alert('Product submitted successfully');
    } catch (error) {
      console.error('Product submission error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\