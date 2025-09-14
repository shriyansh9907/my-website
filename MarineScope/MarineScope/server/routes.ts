import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertOceanographicDataSchema, 
  insertFisheriesDataSchema, 
  insertBiodiversityDataSchema 
} from "@shared/schema";
import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// AI Analytics Service
class AnalyticsService {
  async predictTrends(dataType: 'oceanographic' | 'fisheries' | 'biodiversity', data: any[]) {
    try {
      const prompt = `Analyze the following ${dataType} marine data and predict trends, patterns, and potential anomalies. 

Data: ${JSON.stringify(data.slice(0, 100))} 

Provide analysis in JSON format with: 
- trends (array of trend descriptions)
- patterns (array of pattern descriptions)  
- anomalies (array of anomaly descriptions)
- predictions (array of future predictions)
- confidence (0-1 score)`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are a marine data scientist expert. Analyze marine datasets and provide scientific insights in JSON format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 1000
      });

      return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
      console.error('AI analysis error:', error);
      return {
        trends: [`Analysis temporarily unavailable for ${dataType} data`],
        patterns: ['Automatic pattern detection in progress'],
        anomalies: ['No anomalies detected with current data'],
        predictions: ['Predictive modeling requires more data points'],
        confidence: 0.1
      };
    }
  }

  async generateInsights(query: string, context: any) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a marine research assistant. Provide scientific insights based on oceanographic, fisheries, and biodiversity data."
          },
          {
            role: "user",
            content: `Query: ${query}\n\nContext: ${JSON.stringify(context)}\n\nProvide detailed scientific insights and recommendations.`
          }
        ],
        max_tokens: 500
      });

      return response.choices[0].message.content || 'Insights unavailable at this time.';
    } catch (error) {
      console.error('AI insights error:', error);
      return 'AI insights are temporarily unavailable. Please try again later.';
    }
  }
}

const analyticsService = new AnalyticsService();

export async function registerRoutes(app: Express): Promise<Server> {
  // Data retrieval endpoints
  app.get('/api/oceanographic', async (req, res) => {
    try {
      const { limit, lat, lng, radius } = req.query;
      const region = lat && lng && radius ? { 
        lat: Number(lat), 
        lng: Number(lng), 
        radius: Number(radius) 
      } : undefined;
      
      const data = await storage.getOceanographicData(Number(limit) || 100, region);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch oceanographic data' });
    }
  });

  app.get('/api/fisheries', async (req, res) => {
    try {
      const { limit, region } = req.query;
      const data = await storage.getFisheriesData(Number(limit) || 100, region as string);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch fisheries data' });
    }
  });

  app.get('/api/biodiversity', async (req, res) => {
    try {
      const { limit, lat, lng, radius } = req.query;
      const region = lat && lng && radius ? { 
        lat: Number(lat), 
        lng: Number(lng), 
        radius: Number(radius) 
      } : undefined;
      
      const data = await storage.getBiodiversityData(Number(limit) || 100, region);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch biodiversity data' });
    }
  });

  // Metrics endpoints
  app.get('/api/metrics/oceanographic', async (req, res) => {
    try {
      const metrics = await storage.getOceanographicMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch oceanographic metrics' });
    }
  });

  app.get('/api/metrics/fisheries', async (req, res) => {
    try {
      const metrics = await storage.getFisheriesMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch fisheries metrics' });
    }
  });

  app.get('/api/metrics/biodiversity', async (req, res) => {
    try {
      const metrics = await storage.getBiodiversityMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch biodiversity metrics' });
    }
  });

  // Search endpoint
  app.get('/api/search', async (req, res) => {
    try {
      const { q, type } = req.query;
      if (!q) {
        return res.status(400).json({ error: 'Query parameter is required' });
      }
      
      const results = await storage.searchMarineData(
        q as string, 
        type as 'oceanographic' | 'fisheries' | 'biodiversity'
      );
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: 'Search failed' });
    }
  });

  // AI Analytics endpoints
  app.post('/api/analytics/predict', async (req, res) => {
    try {
      const { dataType, region } = req.body;
      
      let data: any[] = [];
      switch (dataType) {
        case 'oceanographic':
          data = await storage.getOceanographicData(500, region);
          break;
        case 'fisheries':
          data = await storage.getFisheriesData(500, region);
          break;
        case 'biodiversity':
          data = await storage.getBiodiversityData(500, region);
          break;
        default:
          return res.status(400).json({ error: 'Invalid data type' });
      }

      const analysis = await analyticsService.predictTrends(dataType, data);
      
      // Store analysis result
      await storage.createAnalysisResult({
        analysisType: 'trend_prediction',
        dataType,
        region: region ? JSON.stringify(region) : null,
        parameters: { dataCount: data.length },
        results: analysis,
        confidence: analysis.confidence || 0.8
      });
      
      res.json(analysis);
    } catch (error) {
      console.error('Analytics error:', error);
      res.status(500).json({ error: 'Analytics processing failed' });
    }
  });

  app.post('/api/analytics/insights', async (req, res) => {
    try {
      const { query, context } = req.body;
      
      if (!query) {
        return res.status(400).json({ error: 'Query is required' });
      }
      
      const insights = await analyticsService.generateInsights(query, context || {});
      res.json({ insights });
    } catch (error) {
      res.status(500).json({ error: 'Failed to generate insights' });
    }
  });

  // Data import endpoints (for integrating external sources)
  app.post('/api/data/oceanographic', async (req, res) => {
    try {
      const validatedData = insertOceanographicDataSchema.parse(req.body);
      const result = await storage.createOceanographicData(validatedData);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: 'Invalid oceanographic data format' });
    }
  });

  app.post('/api/data/fisheries', async (req, res) => {
    try {
      const validatedData = insertFisheriesDataSchema.parse(req.body);
      const result = await storage.createFisheriesData(validatedData);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: 'Invalid fisheries data format' });
    }
  });

  app.post('/api/data/biodiversity', async (req, res) => {
    try {
      const validatedData = insertBiodiversityDataSchema.parse(req.body);
      const result = await storage.createBiodiversityData(validatedData);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: 'Invalid biodiversity data format' });
    }
  });

  // Export endpoint
  app.get('/api/export/:type', async (req, res) => {
    try {
      const { type } = req.params;
      const { format = 'json' } = req.query;
      
      let data: any[] = [];
      let filename = '';
      
      switch (type) {
        case 'oceanographic':
          data = await storage.getOceanographicData(10000);
          filename = `oceanographic_data_${new Date().toISOString().split('T')[0]}`;
          break;
        case 'fisheries':
          data = await storage.getFisheriesData(10000);
          filename = `fisheries_data_${new Date().toISOString().split('T')[0]}`;
          break;
        case 'biodiversity':
          data = await storage.getBiodiversityData(10000);
          filename = `biodiversity_data_${new Date().toISOString().split('T')[0]}`;
          break;
        default:
          return res.status(400).json({ error: 'Invalid export type' });
      }
      
      if (format === 'csv') {
        // Convert to CSV format
        const headers = Object.keys(data[0] || {});
        const csv = [headers.join(','), ...data.map(row => 
          headers.map(header => JSON.stringify(row[header] || '')).join(',')
        )].join('\n');
        
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}.csv"`);
        res.send(csv);
      } else {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}.json"`);
        res.json(data);
      }
    } catch (error) {
      res.status(500).json({ error: 'Export failed' });
    }
  });

  // Analysis results endpoint
  app.get('/api/analysis', async (req, res) => {
    try {
      const { type, dataType } = req.query;
      const results = await storage.getAnalysisResults(type as string, dataType as string);
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch analysis results' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
