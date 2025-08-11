/* Error types */

/**
 * Represents a generic error structure.
 */
export interface ErrorDetail {
  code: number;
  message: string;
}

/**
 * API error response structure.
 */
export interface ApiErrorResponse {
  error: ErrorDetail;
  status: number;
}
