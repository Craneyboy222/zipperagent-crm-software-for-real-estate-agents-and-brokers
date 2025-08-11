/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    email: {
      required: true,
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
    },
    password: {
      minLength: 8,
      requireSpecialChar: true
    },
    price: {
      min: 0
    }
  },
  submission: {
    maxRetries: 3,
    retryDelay: 1000,
    timeout: 5000
  }
};