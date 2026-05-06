const CURRENT_YEAR = 2026;

const MANUFACTURER_MULTIPLIERS: Record<string, number> = {
  toyota: 1.08,
  bmw: 1.25,
  ford: 0.88,
  chevrolet: 0.85,
  honda: 1.02,
  jeep: 0.95,
  ram: 1.0,
  gmc: 0.92,
  nissan: 0.87,
  dodge: 0.80,
  other: 0.82,
};

const CONDITION_MULTIPLIERS: Record<string, number> = {
  new: 1.35,
  "like new": 1.15,
  excellent: 1.0,
  good: 0.82,
  fair: 0.60,
  salvage: 0.30,
};

const FUEL_MULTIPLIERS: Record<string, number> = {
  electric: 1.18,
  diesel: 1.08,
  hybrid: 1.10,
  gas: 1.0,
  other: 0.88,
};

const TITLE_MULTIPLIERS: Record<string, number> = {
  clean: 1.0,
  lien: 0.95,
  rebuilt: 0.72,
  salvage: 0.52,
  "parts only": 0.30,
  missing: 0.65,
};

const TRANSMISSION_MULTIPLIERS: Record<string, number> = {
  automatic: 1.0,
  manual: 0.94,
  other: 0.90,
};

const DRIVE_MULTIPLIERS: Record<string, number> = {
  "4wd": 1.12,
  rwd: 1.02,
  fwd: 0.95,
};

const TYPE_BASE_PRICES: Record<string, number> = {
  truck: 32000,
  pickup: 30000,
  offroad: 35000,
  SUV: 28000,
  convertible: 26000,
  coupe: 22000,
  sedan: 18000,
  hatchback: 16000,
  wagon: 17000,
  van: 20000,
  "mini-van": 18000,
  bus: 25000,
  other: 18000,
};

const COLOR_MULTIPLIERS: Record<string, number> = {
  white: 1.02,
  silver: 1.01,
  black: 1.02,
  blue: 1.0,
  red: 1.01,
  grey: 1.0,
  green: 0.98,
  brown: 0.97,
  yellow: 0.99,
  orange: 0.98,
  purple: 0.97,
  custom: 1.03,
};

export interface PredictionInput {
  year: number;
  manufacturer: string;
  condition: string;
  fuel: string;
  odometer: number;
  title_status: string;
  transmission: string;
  drive: string;
  type: string;
  paint_color: string;
}

export interface PriceBreakdown {
  base_price: number;
  age_adjustment: number;
  mileage_adjustment: number;
  condition_adjustment: number;
  brand_adjustment: number;
  features_adjustment: number;
}

export interface PredictionResult {
  predicted_price: number;
  price_low: number;
  price_high: number;
  confidence: string;
  breakdown: PriceBreakdown;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function round(value: number, decimals = 0): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function predictCarPrice(input: PredictionInput): PredictionResult {
  const normalizedMfr = input.manufacturer.toLowerCase().trim();
  const normalizedCondition = input.condition.toLowerCase().trim();
  const normalizedFuel = input.fuel.toLowerCase().trim();
  const normalizedTitle = input.title_status.toLowerCase().trim();
  const normalizedTransmission = input.transmission.toLowerCase().trim();
  const normalizedDrive = input.drive.toLowerCase().trim();
  const normalizedType = input.type.trim();
  const normalizedColor = input.paint_color.toLowerCase().trim();

  // Base price from vehicle type
  const base_price = TYPE_BASE_PRICES[normalizedType] ?? 18000;

  // Age depreciation: -6% per year compounded, floor at 25%
  const carAge = clamp(CURRENT_YEAR - input.year, 0, 35);
  const ageMultiplier = clamp(Math.pow(0.94, carAge), 0.20, 1.0);
  const age_adjustment = base_price * (ageMultiplier - 1);

  // Mileage depreciation: about $0.045 per mile, scaled by age
  const avgMileage = carAge * 12000;
  const mileageDelta = input.odometer - avgMileage;
  const mileage_adjustment = clamp(-mileageDelta * 0.042, -15000, 8000);

  // Condition multiplier applied to adjusted price
  const conditionMult = CONDITION_MULTIPLIERS[normalizedCondition] ?? 0.82;
  const priceAfterAge = base_price + age_adjustment + mileage_adjustment;
  const condition_adjustment = priceAfterAge * (conditionMult - 1);

  // Brand premium/discount
  const mfrMult = MANUFACTURER_MULTIPLIERS[normalizedMfr] ?? 0.82;
  const priceAfterCondition = priceAfterAge + condition_adjustment;
  const brand_adjustment = priceAfterCondition * (mfrMult - 1);

  // Remaining features (fuel, title, transmission, drive, color)
  const fuelMult = FUEL_MULTIPLIERS[normalizedFuel] ?? 1.0;
  const titleMult = TITLE_MULTIPLIERS[normalizedTitle] ?? 0.75;
  const transMult = TRANSMISSION_MULTIPLIERS[normalizedTransmission] ?? 1.0;
  const driveMult = DRIVE_MULTIPLIERS[normalizedDrive] ?? 1.0;
  const colorMult = COLOR_MULTIPLIERS[normalizedColor] ?? 1.0;

  const combinedFeatureMult =
    fuelMult * titleMult * transMult * driveMult * colorMult;
  const priceAfterBrand = priceAfterCondition + brand_adjustment;
  const features_adjustment = priceAfterBrand * (combinedFeatureMult - 1);

  // Final price
  let predicted_price = priceAfterBrand + features_adjustment;
  predicted_price = clamp(predicted_price, 500, 200000);
  predicted_price = round(predicted_price, -1); // round to nearest 10

  // Confidence: based on how "complete" the condition is
  const hasGoodData =
    conditionMult > 0.6 &&
    MANUFACTURER_MULTIPLIERS[normalizedMfr] !== undefined &&
    carAge <= 25 &&
    input.odometer < 250000;
  const confidence = hasGoodData ? "high" : carAge <= 30 ? "medium" : "low";

  // Price range: ±10% for high, ±20% for medium, ±30% for low
  const rangePercent =
    confidence === "high" ? 0.10 : confidence === "medium" ? 0.18 : 0.28;
  const price_low = round(
    clamp(predicted_price * (1 - rangePercent), 500, 200000),
    -1,
  );
  const price_high = round(
    clamp(predicted_price * (1 + rangePercent), 500, 200000),
    -1,
  );

  return {
    predicted_price,
    price_low,
    price_high,
    confidence,
    breakdown: {
      base_price: round(base_price),
      age_adjustment: round(age_adjustment),
      mileage_adjustment: round(mileage_adjustment),
      condition_adjustment: round(condition_adjustment),
      brand_adjustment: round(brand_adjustment),
      features_adjustment: round(features_adjustment),
    },
  };
}
