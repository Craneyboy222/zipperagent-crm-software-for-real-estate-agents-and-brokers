import { useRouter } from 'next/router';
import { useEffect } from 'react';

const AdminDashboard = () => {
  const router = useRouter();
  useEffect(() => {
    router.push('/admin/analytics');
  }, [router]);
  return null;
};

export default AdminDashboard;