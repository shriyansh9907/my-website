import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp, Map, Filter, Download, AlertCircle, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ChartsProps {
  title: string;
  description: string;
  chartType: 'heatmap' | 'trends' | 'distribution';
}

interface MarineMetrics {
  avgTemperature?: number;
  avgSalinity?: number;
  dataPoints?: number;
  coverage?: number;
  avgStockHealth?: number;
  totalCatchVolume?: number;
  speciesCount?: number;
  sustainability?: number;
  endangeredCount?: number;
  geneticRecords?: number;
  richnessIndex?: number;
}

export default function Charts({ title, description, chartType }: ChartsProps) {
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
  const [selectedDataset, setSelectedDataset] = useState('temperature');
  const [realTimeData, setRealTimeData] = useState<any[]>([]);
  
  // Fetch marine data based on chart type
  const { data: marineData, isLoading: dataLoading, error: dataError } = useQuery({
    queryKey: ['marineData', chartType, selectedRegion],
    queryFn: () => {
      const endpoint = chartType === 'heatmap' ? '/api/oceanographic' : 
                     chartType === 'trends' ? '/api/fisheries' : '/api/biodiversity';
      const params = new URLSearchParams({ limit: '100' });
      
      if (selectedRegion !== 'global') {
        if (chartType === 'trends') {
          params.append('region', selectedRegion);
        } else {
          // For geographic data, use sample coordinates for different regions
          const regionCoords = {
            atlantic: { lat: 40, lng: -30, radius: 10 },
            pacific: { lat: 0, lng: -150, radius: 15 },
            indian: { lat: -20, lng: 80, radius: 12 },
            arctic: { lat: 80, lng: 0, radius: 8 }
          };
          const coords = regionCoords[selectedRegion as keyof typeof regionCoords];
          if (coords) {
            params.append('lat', coords.lat.toString());
            params.append('lng', coords.lng.toString());
            params.append('radius', coords.radius.toString());
          }
        }
      }
      
      return fetch(`${endpoint}?${params}`).then(res => res.json());
    }
  });
  
  // Fetch metrics based on chart type  
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['metrics', chartType],
    queryFn: () => {
      const endpoint = chartType === 'heatmap' ? '/api/metrics/oceanographic' : 
                     chartType === 'trends' ? '/api/metrics/fisheries' : '/api/metrics/biodiversity';
      return fetch(endpoint).then(res => res.json());
    }
  });
  
  useEffect(() => {
    if (marineData && Array.isArray(marineData)) {
      setRealTimeData(marineData);
    }
  }, [marineData]);

  const handleExport = async () => {
    try {
      const exportType = chartType === 'heatmap' ? 'oceanographic' : 
                        chartType === 'trends' ? 'fisheries' : 'biodiversity';
      const response = await fetch(`/api/export/${exportType}?format=csv`);
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${exportType}_data_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleFilterChange = (type: string, value: string) => {
    console.log(`Filter ${type} changed to:`, value);
    if (type === 'region') setSelectedRegion(value);
    if (type === 'timeframe') setSelectedTimeframe(value);
    if (type === 'dataset') setSelectedDataset(value);
  };

  const renderChart = () => {
    if (dataLoading) {
      return (
        <div className="h-64 flex items-center justify-center">
          <div className="text-center space-y-2">
            <Loader2 className="h-8 w-8 mx-auto text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">Loading marine data...</p>
          </div>
        </div>
      );
    }
    
    if (dataError) {
      return (
        <div className="h-64 flex items-center justify-center">
          <div className="text-center space-y-2">
            <AlertCircle className="h-8 w-8 mx-auto text-destructive" />
            <p className="text-sm text-muted-foreground">Failed to load data</p>
          </div>
        </div>
      );
    }
    
    if (chartType === 'heatmap') {
      const avgTemp = realTimeData.length > 0 ? 
        (realTimeData.reduce((sum, d) => sum + (d.temperature || 0), 0) / realTimeData.length).toFixed(1) : '0';
      const avgSalinity = realTimeData.length > 0 ? 
        (realTimeData.reduce((sum, d) => sum + (d.salinity || 0), 0) / realTimeData.length).toFixed(1) : '0';
      
      return (
        <div className="relative h-64 bg-gradient-to-br from-blue-500/20 via-green-500/20 to-red-500/20 rounded-lg">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2">
              <Map className="h-12 w-12 mx-auto text-primary" />
              <p className="text-lg font-semibold">Ocean Temperature Heatmap</p>
              <p className="text-sm text-muted-foreground">Avg: {avgTemp}°C | Salinity: {avgSalinity}‰</p>
            </div>
          </div>
          <div className="absolute bottom-2 left-2 bg-background/80 backdrop-blur-sm rounded px-2 py-1">
            <span className="text-xs text-muted-foreground">{realTimeData.length} measurements</span>
          </div>
        </div>
      );
    }

    if (chartType === 'trends') {
      const avgStockHealth = realTimeData.length > 0 ? 
        (realTimeData.reduce((sum, d) => sum + (d.stockHealth || 0), 0) / realTimeData.length).toFixed(0) : '0';
      const totalCatch = realTimeData.length > 0 ? 
        realTimeData.reduce((sum, d) => sum + (d.catchVolume || 0), 0).toLocaleString() : '0';
      
      return (
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-muted rounded-lg relative">
          <div className="text-center space-y-2">
            <TrendingUp className="h-12 w-12 mx-auto text-primary" />
            <p className="text-lg font-semibold">Fishery Yield Trends</p>
            <p className="text-sm text-muted-foreground">Avg Health: {avgStockHealth}% | Total Catch: {totalCatch}t</p>
          </div>
          <div className="absolute bottom-2 left-2 bg-background/80 backdrop-blur-sm rounded px-2 py-1">
            <span className="text-xs text-muted-foreground">{realTimeData.length} species tracked</span>
          </div>
        </div>
      );
    }

    const speciesCount = realTimeData.length;
    const endangeredCount = realTimeData.filter(d => ['EN', 'CR', 'VU'].includes(d.conservationStatus)).length;
    
    return (
      <div className="h-64 flex items-center justify-center border-2 border-dashed border-muted rounded-lg relative">
        <div className="text-center space-y-2">
          <BarChart3 className="h-12 w-12 mx-auto text-primary" />
          <p className="text-lg font-semibold">Biodiversity Distribution</p>
          <p className="text-sm text-muted-foreground">{speciesCount} species | {endangeredCount} threatened</p>
        </div>
        <div className="absolute bottom-2 left-2 bg-background/80 backdrop-blur-sm rounded px-2 py-1">
          <span className="text-xs text-muted-foreground">{realTimeData.length} observations</span>
        </div>
      </div>
    );
  };

  return (
    <Card className="hover-elevate">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl font-semibold" data-testid={`chart-title-${chartType}`}>
              {title}
            </CardTitle>
            <CardDescription className="mt-1">
              {description}
            </CardDescription>
          </div>
          <Badge variant="outline" className="capitalize">
            {chartType}
          </Badge>
        </div>

        {/* Chart Controls */}
        <div className="flex flex-wrap gap-3 pt-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={selectedRegion} onValueChange={(value) => handleFilterChange('region', value)}>
              <SelectTrigger className="w-32" data-testid="select-region">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="global">Global</SelectItem>
                <SelectItem value="atlantic">Atlantic</SelectItem>
                <SelectItem value="pacific">Pacific</SelectItem>
                <SelectItem value="indian">Indian Ocean</SelectItem>
                <SelectItem value="arctic">Arctic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Select value={selectedTimeframe} onValueChange={(value) => handleFilterChange('timeframe', value)}>
            <SelectTrigger className="w-32" data-testid="select-timeframe">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 Month</SelectItem>
              <SelectItem value="3months">3 Months</SelectItem>
              <SelectItem value="1year">1 Year</SelectItem>
              <SelectItem value="5years">5 Years</SelectItem>
              <SelectItem value="10years">10 Years</SelectItem>
            </SelectContent>
          </Select>

          {chartType === 'heatmap' && (
            <Select value={selectedDataset} onValueChange={(value) => handleFilterChange('dataset', value)}>
              <SelectTrigger className="w-36" data-testid="select-dataset">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="temperature">Temperature</SelectItem>
                <SelectItem value="salinity">Salinity</SelectItem>
                <SelectItem value="ph">pH Level</SelectItem>
                <SelectItem value="oxygen">Oxygen</SelectItem>
                <SelectItem value="chlorophyll">Chlorophyll</SelectItem>
              </SelectContent>
            </Select>
          )}

          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleExport}
            className="ml-auto hover-elevate"
            data-testid={`button-export-${chartType}`}
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {/* Chart Visualization */}
        {renderChart()}

        {/* Chart Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-4 border-t">
          {chartType === 'heatmap' && metrics && (
            <>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).dataPoints?.toLocaleString() || '0'}</p>
                <p className="text-xs text-muted-foreground">Data Points</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).avgTemperature?.toFixed(1) || '0'}°C</p>
                <p className="text-xs text-muted-foreground">Avg Temp</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).avgSalinity?.toFixed(1) || '0'}‰</p>
                <p className="text-xs text-muted-foreground">Avg Salinity</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).coverage || 0}%</p>
                <p className="text-xs text-muted-foreground">Coverage</p>
              </div>
            </>
          )}
          
          {chartType === 'trends' && metrics && (
            <>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).speciesCount || 0}</p>
                <p className="text-xs text-muted-foreground">Species</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).avgStockHealth?.toFixed(0) || 0}%</p>
                <p className="text-xs text-muted-foreground">Stock Health</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{((metrics as MarineMetrics).totalCatchVolume || 0).toLocaleString()}t</p>
                <p className="text-xs text-muted-foreground">Total Catch</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).sustainability || 0}%</p>
                <p className="text-xs text-muted-foreground">Sustainability</p>
              </div>
            </>
          )}
          
          {chartType === 'distribution' && metrics && (
            <>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).speciesCount || 0}</p>
                <p className="text-xs text-muted-foreground">Species</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).endangeredCount || 0}</p>
                <p className="text-xs text-muted-foreground">Endangered</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{(metrics as MarineMetrics).geneticRecords || 0}</p>
                <p className="text-xs text-muted-foreground">Genetic Records</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{((metrics as MarineMetrics).richnessIndex || 0).toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Richness Index</p>
              </div>
            </>
          )}
          
          {metricsLoading && (
            <div className="col-span-4 text-center">
              <Loader2 className="h-6 w-6 mx-auto text-muted-foreground animate-spin" />
              <p className="text-xs text-muted-foreground mt-1">Loading metrics...</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}