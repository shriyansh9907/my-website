import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq, desc, and, gte, lte, sql } from "drizzle-orm";
import { 
  type User, 
  type InsertUser,
  type OceanographicData,
  type InsertOceanographicData,
  type FisheriesData,
  type InsertFisheriesData,
  type BiodiversityData,
  type InsertBiodiversityData,
  type AnalysisResult,
  type InsertAnalysisResult,
  users,
  oceanographicData,
  fisheriesData,
  biodiversityData,
  analysisResults
} from "@shared/schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const client = postgres(connectionString);
const db = drizzle(client);

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Oceanographic data methods
  getOceanographicData(limit?: number, region?: { lat: number; lng: number; radius: number }): Promise<OceanographicData[]>;
  createOceanographicData(data: InsertOceanographicData): Promise<OceanographicData>;
  getOceanographicMetrics(): Promise<{
    avgTemperature: number;
    avgSalinity: number;
    dataPoints: number;
    coverage: number;
  }>;
  
  // Fisheries data methods
  getFisheriesData(limit?: number, region?: string): Promise<FisheriesData[]>;
  createFisheriesData(data: InsertFisheriesData): Promise<FisheriesData>;
  getFisheriesMetrics(): Promise<{
    avgStockHealth: number;
    totalCatchVolume: number;
    speciesCount: number;
    sustainability: number;
  }>;
  
  // Biodiversity data methods
  getBiodiversityData(limit?: number, region?: { lat: number; lng: number; radius: number }): Promise<BiodiversityData[]>;
  createBiodiversityData(data: InsertBiodiversityData): Promise<BiodiversityData>;
  getBiodiversityMetrics(): Promise<{
    speciesCount: number;
    endangeredCount: number;
    geneticRecords: number;
    richnessIndex: number;
  }>;
  
  // Analysis results methods
  getAnalysisResults(analysisType?: string, dataType?: string): Promise<AnalysisResult[]>;
  createAnalysisResult(result: InsertAnalysisResult): Promise<AnalysisResult>;
  
  // Search methods
  searchMarineData(query: string, type?: 'oceanographic' | 'fisheries' | 'biodiversity'): Promise<{
    oceanographic: OceanographicData[];
    fisheries: FisheriesData[];
    biodiversity: BiodiversityData[];
  }>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  // Oceanographic data methods
  async getOceanographicData(limit = 1000, region?: { lat: number; lng: number; radius: number }): Promise<OceanographicData[]> {
    let query = db.select().from(oceanographicData).orderBy(desc(oceanographicData.measuredAt));
    
    if (region) {
      // Simple bounding box for now - could be enhanced with PostGIS for real geographic queries
      const latRange = 0.01 * region.radius; // approximate degree range
      const lngRange = 0.01 * region.radius;
      query = query.where(
        and(
          sql`CAST(${oceanographicData.latitude} AS DECIMAL) >= ${region.lat - latRange}`,
          sql`CAST(${oceanographicData.latitude} AS DECIMAL) <= ${region.lat + latRange}`,
          sql`CAST(${oceanographicData.longitude} AS DECIMAL) >= ${region.lng - lngRange}`,
          sql`CAST(${oceanographicData.longitude} AS DECIMAL) <= ${region.lng + lngRange}`
        )
      ) as any;
    }
    
    return await query.limit(limit);
  }

  async createOceanographicData(data: InsertOceanographicData): Promise<OceanographicData> {
    const result = await db.insert(oceanographicData).values(data).returning();
    return result[0];
  }

  async getOceanographicMetrics() {
    const result = await db.select({
      avgTemperature: sql<number>`AVG(${oceanographicData.temperature})`,
      avgSalinity: sql<number>`AVG(${oceanographicData.salinity})`,
      dataPoints: sql<number>`COUNT(*)`,
    }).from(oceanographicData);
    
    return {
      avgTemperature: Number(result[0].avgTemperature || 0),
      avgSalinity: Number(result[0].avgSalinity || 0),
      dataPoints: Number(result[0].dataPoints || 0),
      coverage: 94 // Placeholder percentage
    };
  }

  // Fisheries data methods
  async getFisheriesData(limit = 1000, region?: string): Promise<FisheriesData[]> {
    let query = db.select().from(fisheriesData).orderBy(desc(fisheriesData.reportedAt));
    
    if (region) {
      query = query.where(eq(fisheriesData.region, region)) as any;
    }
    
    return await query.limit(limit);
  }

  async createFisheriesData(data: InsertFisheriesData): Promise<FisheriesData> {
    const result = await db.insert(fisheriesData).values(data).returning();
    return result[0];
  }

  async getFisheriesMetrics() {
    const result = await db.select({
      avgStockHealth: sql<number>`AVG(${fisheriesData.stockHealth})`,
      totalCatchVolume: sql<number>`SUM(${fisheriesData.catchVolume})`,
      speciesCount: sql<number>`COUNT(DISTINCT ${fisheriesData.species})`,
    }).from(fisheriesData);
    
    return {
      avgStockHealth: Number(result[0].avgStockHealth || 0),
      totalCatchVolume: Number(result[0].totalCatchVolume || 0),
      speciesCount: Number(result[0].speciesCount || 0),
      sustainability: 68 // Placeholder percentage
    };
  }

  // Biodiversity data methods
  async getBiodiversityData(limit = 1000, region?: { lat: number; lng: number; radius: number }): Promise<BiodiversityData[]> {
    let query = db.select().from(biodiversityData).orderBy(desc(biodiversityData.observedAt));
    
    if (region) {
      const latRange = 0.01 * region.radius;
      const lngRange = 0.01 * region.radius;
      query = query.where(
        and(
          sql`CAST(${biodiversityData.latitude} AS DECIMAL) >= ${region.lat - latRange}`,
          sql`CAST(${biodiversityData.latitude} AS DECIMAL) <= ${region.lat + latRange}`,
          sql`CAST(${biodiversityData.longitude} AS DECIMAL) >= ${region.lng - lngRange}`,
          sql`CAST(${biodiversityData.longitude} AS DECIMAL) <= ${region.lng + lngRange}`
        )
      ) as any;
    }
    
    return await query.limit(limit);
  }

  async createBiodiversityData(data: InsertBiodiversityData): Promise<BiodiversityData> {
    const result = await db.insert(biodiversityData).values(data).returning();
    return result[0];
  }

  async getBiodiversityMetrics() {
    const result = await db.select({
      speciesCount: sql<number>`COUNT(DISTINCT ${biodiversityData.species})`,
      endangeredCount: sql<number>`COUNT(*) FILTER (WHERE ${biodiversityData.conservationStatus} IN ('EN', 'CR'))`,
      geneticRecords: sql<number>`COUNT(*) FILTER (WHERE ${biodiversityData.geneticData} IS NOT NULL)`,
    }).from(biodiversityData);
    
    return {
      speciesCount: Number(result[0].speciesCount || 0),
      endangeredCount: Number(result[0].endangeredCount || 0),
      geneticRecords: Number(result[0].geneticRecords || 0),
      richnessIndex: 0.82 // Placeholder calculated index
    };
  }

  // Analysis results methods
  async getAnalysisResults(analysisType?: string, dataType?: string): Promise<AnalysisResult[]> {
    let query = db.select().from(analysisResults).orderBy(desc(analysisResults.createdAt));
    
    const conditions = [];
    if (analysisType) {
      conditions.push(eq(analysisResults.analysisType, analysisType));
    }
    if (dataType) {
      conditions.push(eq(analysisResults.dataType, dataType));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }
    
    return await query.limit(100);
  }

  async createAnalysisResult(result: InsertAnalysisResult): Promise<AnalysisResult> {
    const dbResult = await db.insert(analysisResults).values(result).returning();
    return dbResult[0];
  }

  // Search methods
  async searchMarineData(query: string, type?: 'oceanographic' | 'fisheries' | 'biodiversity') {
    const searchTerm = `%${query.toLowerCase()}%`;
    
    let oceanographicResults: OceanographicData[] = [];
    let fisheriesResults: FisheriesData[] = [];
    let biodiversityResults: BiodiversityData[] = [];
    
    if (!type || type === 'oceanographic') {
      oceanographicResults = await db.select()
        .from(oceanographicData)
        .where(sql`LOWER(${oceanographicData.dataSource}) LIKE ${searchTerm}`)
        .limit(50);
    }
    
    if (!type || type === 'fisheries') {
      fisheriesResults = await db.select()
        .from(fisheriesData)
        .where(
          sql`LOWER(${fisheriesData.species}) LIKE ${searchTerm} OR LOWER(${fisheriesData.region}) LIKE ${searchTerm}`
        )
        .limit(50);
    }
    
    if (!type || type === 'biodiversity') {
      biodiversityResults = await db.select()
        .from(biodiversityData)
        .where(
          sql`LOWER(${biodiversityData.species}) LIKE ${searchTerm} OR LOWER(${biodiversityData.scientificName}) LIKE ${searchTerm}`
        )
        .limit(50);
    }
    
    return {
      oceanographic: oceanographicResults,
      fisheries: fisheriesResults,
      biodiversity: biodiversityResults
    };
  }
}

export const storage = new DatabaseStorage();
