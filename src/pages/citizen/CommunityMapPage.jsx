import { useState } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import MapFilters from '../../components/maps/MapFilters';
import MapView from '../../components/maps/MapView';
import useIssues from '../../hooks/useIssues';

const CommunityMapPage = () => {
  const { issues } = useIssues();
  const [statusFilter, setStatusFilter] = useState('all');

  const visibleIssues =
    statusFilter === 'all' ? issues : issues.filter((issue) => issue.status === statusFilter);

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      <PageHeader
        title="Community Issue Map"
        subtitle="Explore reported civic issues across neighborhoods."
      />
      <MapFilters status={statusFilter} onStatusChange={setStatusFilter} />
      <MapView issues={visibleIssues} />
    </div>
  );
};

export default CommunityMapPage;
