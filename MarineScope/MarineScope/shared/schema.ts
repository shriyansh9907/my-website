import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Oceanographic data from NOAA, Copernicus, INCOIS
export const oceanographicData = pgTable("oceanographic_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  latitude: numeric("latitude", { precision: 10, scale: 6 }).notNull(),
  longitude: numeric("longitude", { precision: 10, scale: 6 }).notNull(),
  temperature: numeric("temperature", { precision: 5, scale: 2 }),
  salinity: numeric("salinity", { precision: 5, scale: 2 }),
  ph: numeric("ph", { precision: 4, scale: 2 }),
  oxygen: numeric("oxygen", { precision: 6, scale: 2 }),
  chlorophyll: numeric("chlorophyll", { precision: 8, scale: 4 }),
  depth: numeric("depth", { precision: 8, scale: 2 }),
  dataSource: text("data_source").notNull(), // NOAA, Copernicus, INCOIS
  measuredAt: timestamp("measured_at").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  locationIdx: index("oceanographic_location_idx").on(table.latitude, table.longitude),
  measuredAtIdx: index("oceanographic_measured_at_idx").on(table.measuredAt),
}));

// Fisheries data from FAO, CMFRI
export const fisheriesData = pgTable("fisheries_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  region: text("region").notNull(),
  species: text("species").notNull(),
  catchVolume: numeric("catch_volume", { precision: 12, scale: 2 }),
  stockHealth: numeric("stock_health", { precision: 5, scale: 2 }), // percentage
  sustainability: text("sustainability"), // sustainable, overfished, etc.
  fishingMethod: text("fishing_method"),
  dataSource: text("data_source").notNull(), // FAO, CMFRI
  reportedAt: timestamp("reported_at").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  regionIdx: index("fisheries_region_idx").on(table.region),
  speciesIdx: index("fisheries_species_idx").on(table.species),
  reportedAtIdx: index("fisheries_reported_at_idx").on(table.reportedAt),
}));

// Biodiversity data from GBIF, NCBI
export const biodiversityData = pgTable("biodiversity_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  species: text("species").notNull(),
  scientificName: text("scientific_name"),
  latitude: numeric("latitude", { precision: 10, scale: 6 }),
  longitude: numeric("longitude", { precision: 10, scale: 6 }),
  habitat: text("habitat"),
  conservationStatus: text("conservation_status"), // LC, NT, VU, EN, CR, EX
  populationTrend: text("population_trend"), // increasing, stable, decreasing
  geneticData: jsonb("genetic_data"), // molecular/genetic information
  dataSource: text("data_source").notNull(), // GBIF, NCBI, OBIS
  observedAt: timestamp("observed_at").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  speciesIdx: index("biodiversity_species_idx").on(table.species),
  locationIdx: index("biodiversity_location_idx").on(table.latitude, table.longitude),
  observedAtIdx: index("biodiversity_observed_at_idx").on(table.observedAt),
}));

// AI Analysis results
export const analysisResults = pgTable("analysis_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  analysisType: text("analysis_type").notNull(), // trend_prediction, pattern_recognition, anomaly_detection
  dataType: text("data_type").notNull(), // oceanographic, fisheries, biodiversity
  region: text("region"),
  parameters: jsonb("parameters"), // analysis configuration
  results: jsonb("results").notNull(), // AI analysis output
  confidence: numeric("confidence", { precision: 5, scale: 2 }),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  analysisTypeIdx: index("analysis_type_idx").on(table.analysisType),
  dataTypeIdx: index("analysis_data_type_idx").on(table.dataType),
  createdAtIdx: index("analysis_created_at_idx").on(table.createdAt),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertOceanographicDataSchema = createInsertSchema(oceanographicData).omit({
  id: true,
  createdAt: true,
});

export const insertFisheriesDataSchema = createInsertSchema(fisheriesData).omit({
  id: true,
  createdAt: true,
});

export const insertBiodiversityDataSchema = createInsertSchema(biodiversityData).omit({
  id: true,
  createdAt: true,
});

export const insertAnalysisResultSchema = createInsertSchema(analysisResults).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type OceanographicData = typeof oceanographicData.$inferSelect;
export type InsertOceanographicData = z.infer<typeof insertOceanographicDataSchema>;

export type FisheriesData = typeof fisheriesData.$inferSelect;
export type InsertFisheriesData = z.infer<typeof insertFisheriesDataSchema>;

export type BiodiversityData = typeof biodiversityData.$inferSelect;
export type InsertBiodiversityData = z.infer<typeof insertBiodiversityDataSchema>;

export type AnalysisResult = typeof analysisResults.$inferSelect;
export type InsertAnalysisResult = z.infer<typeof insertAnalysisResultSchema>;
