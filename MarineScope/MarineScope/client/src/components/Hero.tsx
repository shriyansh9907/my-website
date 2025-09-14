import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Database, BarChart3, Brain } from "lucide-react";
import heroImage from "@assets/generated_images/Oceanographic_satellite_data_visualization_63f20758.png";

export default function Hero() {
  const handleGetStarted = () => {
    console.log("Get started clicked");
  };

  const handleLearnMore = () => {
    console.log("Learn more clicked");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Oceanographic satellite data visualization" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="outline" className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
              <Database className="w-3 h-3 mr-2" />
              NOAA • GBIF • FAO
            </Badge>
            <Badge variant="outline" className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
              <Brain className="w-3 h-3 mr-2" />
              AI-Powered Analytics
            </Badge>
            <Badge variant="outline" className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
              <BarChart3 className="w-3 h-3 mr-2" />
              Real-time Insights
            </Badge>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Unifying Marine Data
              <br />
              <span className="text-blue-300">with AI Intelligence</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Integrate oceanographic, fisheries, and biodiversity datasets from global sources. 
              Discover patterns, predict trends, and unlock insights with advanced AI analytics.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto py-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Database className="w-8 h-8 text-blue-300 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-white mb-2">Multi-Source Integration</h3>
              <p className="text-gray-300 text-sm">NOAA, Copernicus, GBIF, FAO, CMFRI, and INCOIS data sources</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Brain className="w-8 h-8 text-blue-300 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-white mb-2">AI-Driven Analysis</h3>
              <p className="text-gray-300 text-sm">Trend prediction, pattern recognition, and anomaly detection</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <BarChart3 className="w-8 h-8 text-blue-300 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-white mb-2">Interactive Visualizations</h3>
              <p className="text-gray-300 text-sm">Heatmaps, charts, and biodiversity richness maps</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              className="bg-primary hover:bg-primary/90 text-primary-foreground border border-primary-border px-8 py-3 text-lg"
              data-testid="button-get-started"
            >
              Explore Data Sources
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleLearnMore}
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 px-8 py-3 text-lg"
              data-testid="button-learn-more"
            >
              View Analytics Demo
            </Button>
          </div>

          {/* Data Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">50M+</div>
              <div className="text-gray-300 text-sm">Data Records</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">15</div>
              <div className="text-gray-300 text-sm">Data Sources</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">180+</div>
              <div className="text-gray-300 text-sm">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-gray-300 text-sm">Monitoring</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}