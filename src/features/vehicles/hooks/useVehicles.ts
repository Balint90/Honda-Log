import { useState, useEffect } from "react";
import type { Vehicle } from "../types";
import { fetchVehicles } from "../api/getVehicles";

// 1. A szigorú típusok definiálása (Discriminated Union)
type LoadingState = { status: "loading" };
type SuccessState = { status: "success"; data: Vehicle[] };
type ErrorState = { status: "error"; errorMessage: string };

type VehicleState = LoadingState | SuccessState | ErrorState;

export const useVehicles = () => {
  // 2. Kezdeti állapot: 'loading'
  const [state, setState] = useState<VehicleState>({ status: "loading" });

  useEffect(() => {
    let isMounted = true; // Medior trükk: memóriaszivárgás ellen!

    const loadData = async () => {
      try {
        const data = await fetchVehicles();
        if (isMounted) {
          setState({ status: "success", data });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            status: "error",
            errorMessage: "Nem sikerült betölteni az adatokat.",
          });
        }
      }
    };

    loadData();

    // Takarító (cleanup) függvény, ha a komponens eltűnne a betöltés közben
    return () => {
      isMounted = false;
    };
  }, []);

  return state;
};
