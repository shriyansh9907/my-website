import { storage } from "./storage";

// Sample oceanographic data from various marine regions
const sampleOceanographicData = [
  {
    latitude: "36.7783",
    longitude: "-119.4179", 
    depth: 100,
    temperature: 18.5,
    salinity: 34.2,
    ph: 8.1,
    dissolvedOxygen: 6.8,
    measuredAt: new Date('2024-09-10T08:00:00Z'),
    dataSource: "NOAA Ocean Service",
    parameters: { turbidity: 2.1, chlorophyll: 3.2 }
  },
  {
    latitude: "25.7617",
    longitude: "-80.1918",
    depth: 50,
    temperature: 26.3,
    salinity: 36.1,
    ph: 8.0,
    dissolvedOxygen: 5.9,
    measuredAt: new Date('2024-09-11T12:30:00Z'),
    dataSource: "NOAA Atlantic Oceanographic",
    parameters: { turbidity: 1.8, chlorophyll: 4.5, nitrates: 12.3 }
  },
  {
    latitude: "59.3293",
    longitude: "18.0686",
    depth: 80,
    temperature: 12.7,
    salinity: 32.8,
    ph: 7.9,
    dissolvedOxygen: 8.2,
    measuredAt: new Date('2024-09-12T14:15:00Z'),
    dataSource: "Copernicus Marine Service",
    parameters: { turbidity: 3.4, phosphates: 0.8 }
  },
  {
    latitude: "-33.8688",
    longitude: "151.2093",
    depth: 200,
    temperature: 16.8,
    salinity: 35.4,
    ph: 8.2,
    dissolvedOxygen: 7.1,
    measuredAt: new Date('2024-09-13T09:45:00Z'),
    dataSource: "Australian Ocean Data Network",
    parameters: { turbidity: 1.2, chlorophyll: 2.8, silicates: 18.5 }
  }
];

// Sample fisheries data from global fishing regions
const sampleFisheriesData = [
  {
    species: "Atlantic Cod",
    region: "North Atlantic",
    catchVolume: 1250,
    stockHealth: 72,
    quotaUsage: 68,
    reportedAt: new Date('2024-09-10T00:00:00Z'),
    dataSource: "ICES Fish Stock Assessment",
    metadata: { vessel_count: 45, fishing_days: 180, msy: 85000 }
  },
  {
    species: "Pacific Salmon",
    region: "North Pacific",
    catchVolume: 2100,
    stockHealth: 85,
    quotaUsage: 72,
    reportedAt: new Date('2024-09-11T00:00:00Z'),
    dataSource: "Pacific Fishery Management Council",
    metadata: { vessel_count: 78, fishing_days: 220, spawning_success: 82 }
  },
  {
    species: "European Hake",
    region: "Mediterranean",
    catchVolume: 890,
    stockHealth: 58,
    quotaUsage: 94,
    reportedAt: new Date('2024-09-12T00:00:00Z'),
    dataSource: "FAO Mediterranean Fisheries",
    metadata: { vessel_count: 156, fishing_days: 300, recruitment_index: 0.65 }
  },
  {
    species: "Southern Bluefin Tuna",
    region: "Southern Ocean",
    catchVolume: 320,
    stockHealth: 45,
    quotaUsage: 89,
    reportedAt: new Date('2024-09-13T00:00:00Z'),
    dataSource: "Commission for Conservation of Southern Bluefin Tuna",
    metadata: { vessel_count: 12, fishing_days: 90, spawning_biomass: 41000 }
  }
];

// Sample biodiversity data from marine ecosystems
const sampleBiodiversityData = [
  {
    species: "Humpback Whale",
    scientificName: "Megaptera novaeangliae",
    latitude: "37.7749",
    longitude: "-122.4194",
    habitat: "Coastal waters",
    populationCount: 850,
    conservationStatus: "LC",
    observedAt: new Date('2024-09-10T11:00:00Z'),
    dataSource: "Marine Mammal Commission",
    geneticData: { haplotype: "A1", genetic_diversity: 0.78 },
    traits: { migration_distance: 25000, feeding_strategy: "lunge_feeding" }
  },
  {
    species: "Great White Shark",
    scientificName: "Carcharodon carcharias",
    latitude: "-34.0522",
    longitude: "18.4232",
    habitat: "Pelagic waters",
    populationCount: 3500,
    conservationStatus: "VU",
    observedAt: new Date('2024-09-11T16:30:00Z'),
    dataSource: "IUCN Red List",
    geneticData: { haplotype: "GWS-1", genetic_diversity: 0.62 },
    traits: { max_length: 6.1, diving_depth: 1200 }
  },
  {
    species: "Staghorn Coral",
    scientificName: "Acropora cervicornis",
    latitude: "25.3018",
    longitude: "-77.7911",
    habitat: "Coral reef",
    populationCount: 125000,
    conservationStatus: "CR",
    observedAt: new Date('2024-09-12T13:45:00Z'),
    dataSource: "Coral Restoration Foundation",
    geneticData: { genotype: "AC-CRF-2024", symbiodinium_type: "C1" },
    traits: { growth_rate: 15.2, bleaching_tolerance: 29.5 }
  },
  {
    species: "Green Sea Turtle",
    scientificName: "Chelonia mydas",
    latitude: "21.3099",
    longitude: "-157.8581",
    habitat: "Coastal waters",
    populationCount: 2100,
    conservationStatus: "EN",
    observedAt: new Date('2024-09-13T10:20:00Z'),
    dataSource: "NOAA Marine Turtle Biology",
    geneticData: { mtDNA_haplotype: "CM-A5.1", nesting_site_fidelity: 0.95 },
    traits: { carapace_length: 92.5, nesting_interval: 2.4 }
  }
];

export async function seedDatabase() {
  try {
    console.log('Starting database seeding...');
    
    // Seed oceanographic data
    console.log('Seeding oceanographic data...');
    for (const data of sampleOceanographicData) {
      await storage.createOceanographicData(data);
    }
    
    // Seed fisheries data
    console.log('Seeding fisheries data...');
    for (const data of sampleFisheriesData) {
      await storage.createFisheriesData(data);
    }
    
    // Seed biodiversity data
    console.log('Seeding biodiversity data...');
    for (const data of sampleBiodiversityData) {
      await storage.createBiodiversityData(data);
    }
    
    console.log('Database seeding completed successfully!');
    
    // Get metrics to verify data was inserted
    const oceanMetrics = await storage.getOceanographicMetrics();
    const fisheriesMetrics = await storage.getFisheriesMetrics();
    const biodiversityMetrics = await storage.getBiodiversityMetrics();
    
    console.log('Data verification:');
    console.log(`- Oceanographic records: ${oceanMetrics.dataPoints}`);
    console.log(`- Fisheries species: ${fisheriesMetrics.speciesCount}`);
    console.log(`- Biodiversity species: ${biodiversityMetrics.speciesCount}`);
    
  } catch (error) {
    console.error('Database seeding failed:', error);
    throw error;
  }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}