import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApi = <T = unknown>(url: string, options?: AxiosRequestConfig) => {
  const [response, setResponse] = useState<ApiResponse<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios(url, options);
        setResponse({ data: res.data, loading: false, error: null });
      } catch (error) {
        setResponse({ data: null, loading: false, error: error.message });
      }
    };
    fetchData();
  }, [url, options]);

  return response;
};