import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Waves, Fish, Dna, ArrowUpRight, Activity, TrendingUp, AlertTriangle } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface DataCardProps {
  type: 'oceanographic' | 'fisheries' | 'biodiversity';
  title: string;
  description: string;
  metrics: {
    label: string;
    value: string;
    change?: string;
    trend?: 'up' | 'down' | 'stable';
  }[];
  lastUpdated: string;
  status: 'healthy' | 'warning' | 'critical';
  coverage: number;
}

const typeConfig = {
  oceanographic: {
    icon: Waves,
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    sources: ['NOAA', 'Copernicus', 'INCOIS']
  },
  fisheries: {
    icon: Fish,
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    sources: ['FAO', 'CMFRI', 'Regional']
  },
  biodiversity: {
    icon: Dna,
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    sources: ['GBIF', 'NCBI', 'OBIS']
  }
};

const statusConfig = {
  healthy: { color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", label: "Healthy" },
  warning: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200", label: "Warning" },
  critical: { color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", label: "Critical" }
};

export default function DataCard({
  type,
  title,
  description,
  metrics,
  lastUpdated,
  status,
  coverage
}: DataCardProps) {
  const config = typeConfig[type];
  const IconComponent = config.icon;
  const statusInfo = statusConfig[status];

  const handleViewDetails = () => {
    console.log(`View details for ${type} data:`, title);
  };

  const handleExploreData = () => {
    console.log(`Explore ${type} data:`, title);
  };

  return (
    <Card className="hover-elevate transition-all duration-200">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${config.color}`}>
              <IconComponent className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold" data-testid={`card-title-${type}`}>
                {title}
              </CardTitle>
              <CardDescription className="text-sm mt-1">
                {description}
              </CardDescription>
            </div>
          </div>
          <Badge className={statusInfo.color} data-testid={`status-${type}`}>
            {statusInfo.label}
          </Badge>
        </div>

        {/* Data Sources */}
        <div className="flex flex-wrap gap-1">
          {config.sources.map((source) => (
            <Badge key={source} variant="outline" className="text-xs">
              {source}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                {metric.change && (
                  <div className="flex items-center space-x-1">
                    {metric.trend === 'up' && <TrendingUp className="h-3 w-3 text-green-500" />}
                    {metric.trend === 'down' && <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />}
                    {metric.trend === 'stable' && <Activity className="h-3 w-3 text-gray-500" />}
                    <span className={`text-xs ${
                      metric.trend === 'up' ? 'text-green-600' : 
                      metric.trend === 'down' ? 'text-red-600' : 
                      'text-gray-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-lg font-semibold" data-testid={`metric-${type}-${index}`}>
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Coverage Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Data Coverage</span>
            <span className="text-sm font-medium">{coverage}%</span>
          </div>
          <Progress value={coverage} className="h-2" data-testid={`coverage-${type}`} />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 pt-4">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleViewDetails}
            className="flex-1 hover-elevate"
            data-testid={`button-details-${type}`}
          >
            View Details
            <ArrowUpRight className="ml-2 h-3 w-3" />
          </Button>
          <Button 
            size="sm" 
            onClick={handleExploreData}
            className="flex-1 hover-elevate"
            data-testid={`button-explore-${type}`}
          >
            Explore Data
          </Button>
        </div>

        {/* Last Updated */}
        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">
            Last updated: {lastUpdated}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}