import type { SensorData } from "./store";

function randomInRange(min: number, max: number): number {
    return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}

// ─── Detailed Crop Profiles ──────────────────────────────────────
export interface CropProfile {
    name: string;
    scientificName: string;
    growthStages: string[];
    idealSeason: string;
    waterNeed: "Low" | "Medium" | "High";
    diseaseRisk: string[];
    yieldUnit: string;
    avgYieldPerAcre: string;
    ranges: {
        temp: [number, number];
        humidity: [number, number];
        soil: [number, number];
        light: [number, number];
    };
}

export const CROP_PROFILES: Record<string, CropProfile> = {
    Rice: {
        name: "Rice",
        scientificName: "Oryza sativa",
        growthStages: ["Germination", "Seedling", "Tillering", "Flowering", "Grain Filling", "Maturity"],
        idealSeason: "Kharif (Jun–Nov)",
        waterNeed: "High",
        diseaseRisk: ["Bacterial Leaf Blight", "Brown Spot", "Blast", "Tungro Virus"],
        yieldUnit: "kg/acre",
        avgYieldPerAcre: "2,400–3,200",
        ranges: { temp: [25, 35], humidity: [60, 90], soil: [60, 85], light: [300, 600] },
    },
    Wheat: {
        name: "Wheat",
        scientificName: "Triticum aestivum",
        growthStages: ["Germination", "Seedling", "Tillering", "Booting", "Heading", "Maturity"],
        idealSeason: "Rabi (Nov–Apr)",
        waterNeed: "Medium",
        diseaseRisk: ["Rust", "Powdery Mildew", "Septoria", "Loose Smut"],
        yieldUnit: "kg/acre",
        avgYieldPerAcre: "1,600–2,000",
        ranges: { temp: [15, 25], humidity: [40, 70], soil: [30, 55], light: [400, 700] },
    },
    Corn: {
        name: "Corn",
        scientificName: "Zea mays",
        growthStages: ["Emergence", "V6 Leaf", "Tasseling", "Silking", "Denting", "Maturity"],
        idealSeason: "Kharif (Jun–Sep)",
        waterNeed: "Medium",
        diseaseRisk: ["Northern Leaf Blight", "Stalk Rot", "Gray Leaf Spot"],
        yieldUnit: "kg/acre",
        avgYieldPerAcre: "3,200–4,000",
        ranges: { temp: [20, 30], humidity: [50, 80], soil: [40, 65], light: [350, 650] },
    },
    Tomato: {
        name: "Tomato",
        scientificName: "Solanum lycopersicum",
        growthStages: ["Seedling", "Vegetative", "Flowering", "Fruit Setting", "Ripening"],
        idealSeason: "Year-round (protected)",
        waterNeed: "Medium",
        diseaseRisk: ["Early Blight", "Late Blight", "Fusarium Wilt", "Mosaic Virus"],
        yieldUnit: "kg/acre",
        avgYieldPerAcre: "8,000–12,000",
        ranges: { temp: [20, 28], humidity: [50, 75], soil: [45, 65], light: [500, 800] },
    },
    Cotton: {
        name: "Cotton",
        scientificName: "Gossypium hirsutum",
        growthStages: ["Emergence", "Squaring", "Flowering", "Boll Development", "Boll Opening"],
        idealSeason: "Kharif (Apr–Oct)",
        waterNeed: "Low",
        diseaseRisk: ["Anthracnose", "Bacterial Blight", "Root Rot", "Bollworm"],
        yieldUnit: "kg/acre",
        avgYieldPerAcre: "600–800",
        ranges: { temp: [25, 35], humidity: [40, 65], soil: [35, 55], light: [500, 900] },
    },
    Sugarcane: {
        name: "Sugarcane",
        scientificName: "Saccharum officinarum",
        growthStages: ["Germination", "Tillering", "Grand Growth", "Maturity", "Harvest"],
        idealSeason: "Year-round (12–18 month cycle)",
        waterNeed: "High",
        diseaseRisk: ["Red Rot", "Smut", "Wilt", "Leaf Scald"],
        yieldUnit: "tonnes/acre",
        avgYieldPerAcre: "30–40",
        ranges: { temp: [26, 38], humidity: [55, 85], soil: [55, 80], light: [400, 700] },
    },
    Soybean: {
        name: "Soybean",
        scientificName: "Glycine max",
        growthStages: ["Emergence", "Vegetative", "Flowering", "Pod Development", "Maturity"],
        idealSeason: "Kharif (Jun–Oct)",
        waterNeed: "Medium",
        diseaseRisk: ["Soybean Rust", "Charcoal Rot", "Bacterial Blight"],
        yieldUnit: "kg/acre",
        avgYieldPerAcre: "800–1,200",
        ranges: { temp: [20, 30], humidity: [50, 75], soil: [40, 60], light: [400, 650] },
    },
    Potato: {
        name: "Potato",
        scientificName: "Solanum tuberosum",
        growthStages: ["Sprout", "Vegetative", "Tuber Initiation", "Tuber Bulking", "Maturation"],
        idealSeason: "Rabi (Oct–Feb)",
        waterNeed: "Medium",
        diseaseRisk: ["Late Blight", "Early Blight", "Black Scurf", "Bacterial Wilt"],
        yieldUnit: "kg/acre",
        avgYieldPerAcre: "6,000–10,000",
        ranges: { temp: [15, 22], humidity: [60, 80], soil: [50, 70], light: [350, 600] },
    },
};

// ─── Sensor Generator ────────────────────────────────────────────

export function generateSensorReading(crop: string): SensorData {
    const profile = CROP_PROFILES[crop] || CROP_PROFILES.Rice;
    const ranges = profile.ranges;
    const noise = () => randomInRange(-2, 2);

    return {
        temperature: randomInRange(...ranges.temp) + noise(),
        humidity: randomInRange(...ranges.humidity) + noise(),
        soilMoisture: Math.max(0, Math.min(100, randomInRange(...ranges.soil) + noise())),
        lightIntensity: Math.max(0, randomInRange(...ranges.light) + noise() * 20),
        timestamp: Date.now(),
    };
}

export function getCropList(): string[] {
    return Object.keys(CROP_PROFILES);
}

export function getCropProfile(crop: string): CropProfile {
    return CROP_PROFILES[crop] || CROP_PROFILES.Rice;
}

// ─── Crop Survival Score ─────────────────────────────────────────
// How well a crop would do in the given conditions (0–100)
export function calculateSurvivalScore(crop: string, data: SensorData): number {
    const profile = CROP_PROFILES[crop] || CROP_PROFILES.Rice;
    const r = profile.ranges;

    const tempScore = clampScore(data.temperature, r.temp[0], r.temp[1]);
    const humidScore = clampScore(data.humidity, r.humidity[0], r.humidity[1]);
    const soilScore = clampScore(data.soilMoisture, r.soil[0], r.soil[1]);
    const lightScore = clampScore(data.lightIntensity, r.light[0], r.light[1]);

    const weighted = tempScore * 0.3 + humidScore * 0.25 + soilScore * 0.25 + lightScore * 0.2;
    return Math.round(Math.min(100, Math.max(0, weighted + randomInRange(-3, 3))));
}

function clampScore(value: number, min: number, max: number): number {
    if (value >= min && value <= max) return 90 + randomInRange(0, 10);
    const dist = value < min ? min - value : value - max;
    return Math.max(0, 90 - dist * 4);
}

// ─── Disease risk calculation ────────────────────────────────────
export function calculateDiseaseRisk(data: SensorData): number {
    let risk = 0;
    if (data.humidity > 80) risk += 30;
    else if (data.humidity > 65) risk += 15;
    if (data.temperature > 28 && data.temperature < 35) risk += 20;
    if (data.soilMoisture > 70) risk += 20;
    else if (data.soilMoisture > 55) risk += 10;
    if (data.lightIntensity < 300) risk += 10;

    return Math.min(100, Math.max(0, risk + randomInRange(-5, 5)));
}
