import DataCard from '../DataCard';

export default function DataCardExample() {
  // todo: remove mock functionality - sample data for oceanographic visualization
  const sampleOceanographicData = {
    type: 'oceanographic' as const,
    title: 'Ocean Temperature & Salinity',
    description: 'Global sea surface temperature and salinity measurements from NOAA and Copernicus Marine Service',
    metrics: [
      { label: 'Avg Temperature', value: '15.2°C', change: '+0.3°C', trend: 'up' as const },
      { label: 'Salinity Level', value: '34.8 PSU', change: '±0.1', trend: 'stable' as const },
      { label: 'Data Points', value: '2.4M', change: '+120K', trend: 'up' as const },
      { label: 'Coverage', value: 'Global', change: '98%', trend: 'stable' as const }
    ],
    lastUpdated: '2 hours ago',
    status: 'healthy' as const,
    coverage: 94
  };

  const sampleFisheriesData = {
    type: 'fisheries' as const,
    title: 'Fish Stock Assessment',
    description: 'Commercial fisheries data and stock levels from FAO and regional management councils',
    metrics: [
      { label: 'Stock Health', value: '72%', change: '-3%', trend: 'down' as const },
      { label: 'Catch Volume', value: '1.8M tons', change: '+5%', trend: 'up' as const },
      { label: 'Species', value: '450', change: '+12', trend: 'up' as const },
      { label: 'Sustainability', value: '68%', change: '+2%', trend: 'up' as const }
    ],
    lastUpdated: '4 hours ago',
    status: 'warning' as const,
    coverage: 87
  };

  const sampleBiodiversityData = {
    type: 'biodiversity' as const,
    title: 'Marine Biodiversity Index',
    description: 'Species occurrence and genetic diversity data from GBIF and molecular databases',
    metrics: [
      { label: 'Species Count', value: '245K', change: '+1.2K', trend: 'up' as const },
      { label: 'Endangered', value: '3,840', change: '+89', trend: 'down' as const },
      { label: 'Genetic Records', value: '89K', change: '+450', trend: 'up' as const },
      { label: 'Richness Index', value: '0.82', change: '-0.02', trend: 'down' as const }
    ],
    lastUpdated: '1 hour ago',
    status: 'critical' as const,
    coverage: 76
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      <DataCard {...sampleOceanographicData} />
      <DataCard {...sampleFisheriesData} />
      <DataCard {...sampleBiodiversityData} />
    </div>
  );
}