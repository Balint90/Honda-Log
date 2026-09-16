export type EngineType = "1.6 i-DTEC" | "2.2 i-CTDi" | "Other";

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  engine: EngineType;
  paintCode?: string;
  tireSize?: string;
}
