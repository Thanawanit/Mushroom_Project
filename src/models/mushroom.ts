export interface Prediction {
  name: string; // Scientific name
  display_name: string; // Thai name
  confidence: number; // percentage (0-100)
  toxicity?: 'edible' | 'poisonous' | 'caution';
  description?: string;
  habitat?: string;
}

export interface ScanResult {
  id: string;
  timestamp: number;
  imageUrl: string;
  predictions: Prediction[];
  primaryMushroom: Prediction;
}
