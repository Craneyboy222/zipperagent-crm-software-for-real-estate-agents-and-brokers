import React from 'react';
import { useRouter } from 'next/router';
import { Layout } from '../../components/Layout';
import { ProductDetail } from '../../components/ProductDetail';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <Layout>
      <div className="container mx-auto px-4">
        <section aria-labelledby="product-detail">
          <h1 id="product-detail" className="text-2xl font-bold mt-4">Product Detail</h1>
          <ProductDetail productId={id as string} />
        </section>
      </div>
    </Layout>
  );
};

export default ProductDetailPage;
