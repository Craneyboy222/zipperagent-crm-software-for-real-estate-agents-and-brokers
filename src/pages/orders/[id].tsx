import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderDetail } from '../../components/OrderDetail';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const OrderPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <Error message={error.message} />;

  return <OrderDetail order={order} />;
};

export default OrderPage;