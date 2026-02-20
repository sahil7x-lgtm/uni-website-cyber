
export enum RecognitionType {
  FACE = 'FACE',
  PLATE = 'PLATE',
  BOTH = 'BOTH'
}

export type AnalysisMode = 'FACE' | 'PLATE';

export interface FaceDetails {
  id: string;
  ageRange?: string;
  emotion?: string;
  gender?: string;
  confidence: number;
  features: string[];
  externalSource?: string; // Name of external source if found on internet
}

export interface PlateDetails {
  number: string;
  region?: string;
  vehicleType?: string;
  color?: string;
  confidence: number;
}

export interface DatabaseEntry {
  id: string;
  type: 'PERSON' | 'VEHICLE';
  identifier: string; // Plate number or Person Name/ID
  status: 'AUTHORIZED' | 'FLAGGED' | 'GUEST';
  details: string;
  lastSeen?: number;
  avatar?: string;
}

export interface RecognitionMatch {
  entry: DatabaseEntry;
  type: 'FACE' | 'PLATE';
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface RecognitionResult {
  timestamp: number;
  type: RecognitionType;
  faces: FaceDetails[];
  plates: PlateDetails[];
  summary: string;
  imageUrl: string;
  matches: RecognitionMatch[];
  sources?: GroundingSource[];
}

export interface AnalysisResponse {
  faces: FaceDetails[];
  plates: PlateDetails[];
  summary: string;
}
