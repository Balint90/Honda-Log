import type { Vehicle } from "../types";
import { mockVehicles } from "./mockData";

export const fetchVehicles = async (): Promise<Vehicle[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockVehicles);
    }, 800); // 800ms "szerver válaszidő"
  });
};
