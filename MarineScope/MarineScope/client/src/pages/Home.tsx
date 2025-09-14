import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import DataCard from '@/components/DataCard';
import Charts from '@/components/Charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle, Activity, ArrowRight, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  
  // Fetch metrics for all data types
  const { data: oceanMetrics, isLoading: oceanLoading } = useQuery({
    queryKey: ['metrics', 'oceanographic'],
    queryFn: () => fetch('/api/metrics/oceanographic').then(res => res.json())
  });
  
  const { data: fishMetrics, isLoading: fishLoading } = useQuery({
    queryKey: ['metrics', 'fisheries'],
    queryFn: () => fetch('/api/metrics/fisheries').then(res => res.json())
  });
  
  const { data: bioMetrics, isLoading: bioLoading } = useQuery({
    queryKey: ['metrics', 'biodiversity'],
    queryFn: () => fetch('/api/metrics/biodiversity').then(res => res.json())
  });
  
  const isLoading = oceanLoading || fishLoading || bioLoading;

  // Theme management
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle('dark', shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle('dark', newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  // Generate data cards from real metrics
  const dataCards = [
    {
      type: 'oceanographic' as const,
      title: 'Ocean Temperature & Salinity',
      description: 'Global sea surface temperature and salinity measurements from NOAA and Copernicus Marine Service',
      metrics: [
        { 
          label: 'Avg Temperature', 
          value: oceanMetrics ? `${oceanMetrics.avgTemperature?.toFixed(1) || '0'}°C` : 'Loading...', 
          change: '+0.3°C', 
          trend: 'up' as const 
        },
        { 
          label: 'Avg Salinity', 
          value: oceanMetrics ? `${oceanMetrics.avgSalinity?.toFixed(1) || '0'}‰` : 'Loading...', 
          change: '±0.1', 
          trend: 'stable' as const 
        },
        { 
          label: 'Data Points', 
          value: oceanMetrics ? `${(oceanMetrics.dataPoints || 0).toLocaleString()}` : 'Loading...', 
          change: '+120K', 
          trend: 'up' as const 
        },
        { 
          label: 'Coverage', 
          value: oceanMetrics ? `${oceanMetrics.coverage || 0}%` : 'Loading...', 
          change: '98%', 
          trend: 'stable' as const 
        }
      ],
      lastUpdated: '2 hours ago',
      status: 'healthy' as const,
      coverage: oceanMetrics?.coverage || 94
    },
    {
      type: 'fisheries' as const,
      title: 'Fish Stock Assessment',
      description: 'Commercial fisheries data and stock levels from FAO and regional management councils',
      metrics: [
        { 
          label: 'Avg Stock Health', 
          value: fishMetrics ? `${fishMetrics.avgStockHealth?.toFixed(0) || '0'}%` : 'Loading...', 
          change: '-3%', 
          trend: 'down' as const 
        },
        { 
          label: 'Total Catch', 
          value: fishMetrics ? `${(fishMetrics.totalCatchVolume || 0).toLocaleString()}t` : 'Loading...', 
          change: '+5%', 
          trend: 'up' as const 
        },
        { 
          label: 'Species Tracked', 
          value: fishMetrics ? `${fishMetrics.speciesCount || 0}` : 'Loading...', 
          change: '+12', 
          trend: 'up' as const 
        },
        { 
          label: 'Sustainability', 
          value: fishMetrics ? `${fishMetrics.sustainability || 0}%` : 'Loading...', 
          change: '+2%', 
          trend: 'up' as const 
        }
      ],
      lastUpdated: '4 hours ago',
      status: (fishMetrics?.avgStockHealth || 0) > 75 ? 'healthy' as const : (fishMetrics?.avgStockHealth || 0) > 50 ? 'warning' as const : 'critical' as const,
      coverage: fishMetrics?.sustainability || 87
    },
    {
      type: 'biodiversity' as const,
      title: 'Marine Biodiversity Index',
      description: 'Species occurrence and genetic diversity data from GBIF and molecular databases',
      metrics: [
        { 
          label: 'Species Count', 
          value: bioMetrics ? `${(bioMetrics.speciesCount || 0).toLocaleString()}` : 'Loading...', 
          change: '+1.2K', 
          trend: 'up' as const 
        },
        { 
          label: 'Endangered', 
          value: bioMetrics ? `${(bioMetrics.endangeredCount || 0).toLocaleString()}` : 'Loading...', 
          change: '+89', 
          trend: 'down' as const 
        },
        { 
          label: 'Genetic Records', 
          value: bioMetrics ? `${(bioMetrics.geneticRecords || 0).toLocaleString()}` : 'Loading...', 
          change: '+450', 
          trend: 'up' as const 
        },
        { 
          label: 'Richness Index', 
          value: bioMetrics ? `${bioMetrics.richnessIndex?.toFixed(2) || '0.00'}` : 'Loading...', 
          change: '-0.02', 
          trend: 'down' as const 
        }
      ],
      lastUpdated: '1 hour ago',
      status: (bioMetrics?.endangeredCount || 0) > 2 ? 'critical' as const : 'warning' as const,
      coverage: Math.round((bioMetrics?.richnessIndex || 0.76) * 100)
    }
  ];

  const chartData = [
    {
      title: "Global Ocean Temperature Patterns",
      description: "Real-time sea surface temperature data from NOAA satellites and buoy networks",
      chartType: 'heatmap' as const
    },
    {
      title: "Fish Stock Sustainability Trends",
      description: "Commercial fisheries catch data and stock assessments over time",
      chartType: 'trends' as const
    },
    {
      title: "Marine Species Distribution",
      description: "Biodiversity richness and species occurrence patterns from GBIF data",
      chartType: 'distribution' as const
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header onToggleTheme={toggleTheme} isDark={isDark} />
      
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* System Status */}
        <section className="py-12 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                    <div>
                      <p className="text-lg font-semibold">System Healthy</p>
                      <p className="text-sm text-muted-foreground">All data sources operational</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <Activity className="h-8 w-8 text-blue-500" />
                    <div>
                      <p className="text-lg font-semibold">Live Updates</p>
                      <p className="text-sm text-muted-foreground">Real-time data streaming</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-8 w-8 text-yellow-500" />
                    <div>
                      <p className="text-lg font-semibold">2 Alerts</p>
                      <p className="text-sm text-muted-foreground">Requires attention</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Data Sources Overview */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Marine Data Sources</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive integration of oceanographic, fisheries, and biodiversity datasets from leading global institutions
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index} className="h-80">
                    <CardContent className="p-6 flex items-center justify-center h-full">
                      <div className="text-center space-y-2">
                        <Loader2 className="h-8 w-8 mx-auto text-primary animate-spin" />
                        <p className="text-sm text-muted-foreground">Loading marine data...</p>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                dataCards.map((data, index) => (
                  <DataCard key={index} {...data} />
                ))
              )}
            </div>
          </div>
        </section>
        
        {/* Analytics & Visualizations */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">AI-Powered Analytics</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Interactive visualizations and predictive insights from advanced machine learning models
              </p>
            </div>
            
            <div className="space-y-8">
              {chartData.map((chart, index) => (
                <Charts key={index} {...chart} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Explore Marine Data?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Get started with our comprehensive marine data platform and unlock insights from global ocean datasets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8 py-3 text-lg" data-testid="button-start-analysis">
                Start Data Analysis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-3 text-lg" data-testid="button-view-docs">
                View Documentation
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t py-12 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Data Sources</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>NOAA - Oceanographic Data</p>
                <p>FAO - Fisheries Statistics</p>
                <p>GBIF - Biodiversity Records</p>
                <p>NCBI - Molecular Data</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Analytics</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Trend Prediction</p>
                <p>Pattern Recognition</p>
                <p>Anomaly Detection</p>
                <p>Risk Assessment</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Visualizations</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Ocean Heatmaps</p>
                <p>Fishery Trends</p>
                <p>Species Distribution</p>
                <p>Risk Mapping</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Platform</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Real-time Updates</p>
                <p>API Access</p>
                <p>Data Export</p>
                <p>24/7 Monitoring</p>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 Marinescope. AI-driven marine data platform for oceanographic, fisheries, and biodiversity research.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}