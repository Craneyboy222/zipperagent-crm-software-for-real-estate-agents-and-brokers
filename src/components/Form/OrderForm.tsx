import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

interface OrderFormInputs {
  customerName: string;
  productName: string;
  quantity: number;
  address: string;
}

const schema = yup.object({
  customerName: yup.string().required('Customer name is required'),
  productName: yup.string().required('Product name is required'),
  quantity: yup.number().positive('Quantity must be a positive number').required('Quantity is required'),
  address: yup.string().required('Address is required')
}).required();

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Simulate API call
      console.log('Submitting order:', data);
      alert('Order submitted successfully');
    } catch (error) {
      console.error('Order submission error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\