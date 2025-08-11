import React from 'react';
import { Layout } from '../components/Layout';
import { OrderList } from '../components/OrderList';

const OrdersPage: React.FC = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4">
        <section aria-labelledby="order-list">
          <h1 id="order-list" className="text-2xl font-bold mt-4">Orders</h1>
          <OrderList />
        </section>
      </div>
    </Layout>
  );
};

export default OrdersPage;
