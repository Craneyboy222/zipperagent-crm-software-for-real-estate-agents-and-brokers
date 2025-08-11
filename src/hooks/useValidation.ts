type Validator<T> = (value: T) => string | null;

export const useValidation = <T>(validators: Validator<T>[]) => {
  const validate = (value: T) => {
    for (const validator of validators) {
      const error = validator(value);
      if (error) return error;
    }
    return null;
  };

  return { validate };
};