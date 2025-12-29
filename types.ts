
export enum Language {
  EN = 'en',
  TA = 'ta'
}

export enum Region {
  NORTH = 'North',
  SOUTH = 'South',
  EAST = 'East',
  WEST = 'West'
}

export interface Unit {
  id: string;
  nameEn: string;
  nameTa: string;
  sqFtValue: number; // Factor to convert to Sq. Ft.
}

export interface HistoryItem {
  id: string;
  date: number;
  type: string;
  title: string;
  result: string;
  details: string;
}

export type ViewType = 
  | 'HOME' 
  | 'CONVERTER' 
  | 'CUSTOM_CONVERTER'
  | 'SIMPLE_AREA' 
  | 'TRIANGLE_AREA' 
  | 'FOUR_SIDE_AREA' 
  | 'MULTIPLE_AREA'
  | 'HISTORY' 
  | 'TABLE' 
  | 'AI_CHAT'
  | 'SETTINGS';
