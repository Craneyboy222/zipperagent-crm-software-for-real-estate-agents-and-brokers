import React from 'react';
import { GetServerSideProps } from 'next';
import { PropertyList } from '../components/PropertyList';
import { FeaturedProperties } from '../components/FeaturedProperties';
import { CallToAction } from '../components/CallToAction';
import { Layout } from '../components/Layout';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4">
        <section aria-labelledby="idx-listings">
          <h1 id="idx-listings" className="text-2xl font-bold mt-4">IDX Listings</h1>
          <PropertyList />
        </section>

        <section aria-labelledby="featured-properties" className="mt-8">
          <h2 id="featured-properties" className="text-xl font-semibold">Featured Properties</h2>
          <FeaturedProperties />
        </section>

        <section aria-labelledby="demo-booking" className="mt-8">
          <CallToAction />
        </section>
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  // Fetch data for properties
  return { props: {} };
};

export default HomePage;
