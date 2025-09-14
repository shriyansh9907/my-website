import Charts from '../Charts';

export default function ChartsExample() {
  // todo: remove mock functionality - sample charts for marine data visualization
  return (
    <div className="space-y-8 p-6">
      <Charts 
        title="Global Ocean Temperature Patterns"
        description="Real-time sea surface temperature data from NOAA satellites and buoy networks"
        chartType="heatmap"
      />
      
      <Charts 
        title="Fish Stock Sustainability Trends"
        description="Commercial fisheries catch data and stock assessments over time"
        chartType="trends"
      />
      
      <Charts 
        title="Marine Species Distribution"
        description="Biodiversity richness and species occurrence patterns from GBIF data"
        chartType="distribution"
      />
    </div>
  );
}