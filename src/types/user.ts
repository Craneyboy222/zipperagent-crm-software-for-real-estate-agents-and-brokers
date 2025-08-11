/* User types */

/**
 * Represents a user within the application.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'agent' | 'customer';
}

/**
 * Represents a subset of user details for public display.
 */
export interface PublicUserInfo {
  id: number;
  name: string;
  email: string;
}
