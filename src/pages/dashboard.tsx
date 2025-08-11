import React from 'react';
import { Layout } from '../components/Layout';
import { LeadList } from '../components/LeadList';
import { PropertyManagement } from '../components/PropertyManagement';
import { CampaignOverview } from '../components/CampaignOverview';

const DashboardPage: React.FC = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4">
        <section aria-labelledby="lead-list">
          <h1 id="lead-list" className="text-2xl font-bold mt-4">Lead List</h1>
          <LeadList />
        </section>

        <section aria-labelledby="property-management" className="mt-8">
          <h2 id="property-management" className="text-xl font-semibold">Property Management</h2>
          <PropertyManagement />
        </section>

        <section aria-labelledby="campaign-overview" className="mt-8">
          <h2 id="campaign-overview" className="text-xl font-semibold">Campaign Overview</h2>
          <CampaignOverview />
        </section>
      </div>
    </Layout>
  );
};

export default DashboardPage;
