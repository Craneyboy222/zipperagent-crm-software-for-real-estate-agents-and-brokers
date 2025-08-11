import { useState, useEffect } from 'react';
import axios from 'axios';

interface AuthState {
  user: { id: string; name: string; email: string } | null;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    loading: false,
    error: null,
  });

  const login = async (email: string, password: string) => {
    setAuthState({ ...authState, loading: true });
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      setAuthState({ user: response.data.user, loading: false, error: null });
    } catch (error) {
      setAuthState({ user: null, loading: false, error: error.message });
    }
  };

  const logout = () => {
    setAuthState({ user: null, loading: false, error: null });
  };

  return { ...authState, login, logout };
};