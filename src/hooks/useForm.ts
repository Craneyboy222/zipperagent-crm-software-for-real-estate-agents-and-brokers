import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: { [key in keyof T]?: string };
}

export const useForm = <T>(initialValues: T) => {
  const [formState, setFormState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
  });

  const handleChange = (name: keyof T, value: string) => {
    setFormState({
      ...formState,
      values: { ...formState.values, [name]: value },
    });
  };

  const handleBlur = (name: keyof T) => {
    // Add validation here
  };

  return {
    values: formState.values,
    errors: formState.errors,
    handleChange,
    handleBlur,
  };
};