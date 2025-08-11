import React from 'react';
import { Layout } from '../components/Layout';
import { ProductList } from '../components/ProductList';

const ProductsPage: React.FC = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4">
        <section aria-labelledby="product-list">
          <h1 id="product-list" className="text-2xl font-bold mt-4">Products</h1>
          <ProductList />
        </section>
      </div>
    </Layout>
  );
};

export default ProductsPage;
