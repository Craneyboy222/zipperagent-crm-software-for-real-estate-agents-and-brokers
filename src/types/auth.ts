/* Authentication types */

/**
 * Payload for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Response from the authentication service.
 */
export interface AuthResponse {
  token: string;
  user: PublicUserInfo;
}
