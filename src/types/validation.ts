/* Validation types */

/**
 * Validation error details.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Response format for validation failures.
 */
export interface ValidationResponse {
  errors: ValidationError[];
}
