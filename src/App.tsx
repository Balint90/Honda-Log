import { useState } from "react";
import VehicleCard, {
  type Vehicle,
} from "./features/vehicles/components/VehicleCard";
import VehicleForm from "./features/vehicles/components/VehicleForm";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [vehicles, setVehicles] = useLocalStorage<Vehicle[]>(
    "honda-log-vehicles",
    [],
  );

  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  const handleEditVehice = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveVehicle = (savedVehicle: Vehicle) => {
    if (editingVehicle) {
      // Ha szerkesztettünk: a .map() segítségével megtaláljuk és felülírjuk a régit
      setVehicles(
        vehicles.map((vehicle) =>
          vehicle.id === savedVehicle.id ? savedVehicle : vehicle,
        ),
      );
      // Kilépünk a szerkesztő módból
      setEditingVehicle(null);
    } else {
      // Ha nem szerkesztettünk: hozzáadjuk a lista végére
      setVehicles([...vehicles, savedVehicle]);
    }
  };

  const handleDeleteVehicle = (idToDelete: string) => {
    setVehicles(vehicles.filter((vehicle) => vehicle.id !== idToDelete));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Garázs (Honda Log)
        </h1>

        <VehicleForm
          key={editingVehicle?.id ?? "new"}
          onSubmitVehicle={handleSaveVehicle}
          editingVehicle={editingVehicle}
        />

        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Járműveim ({vehicles.length})
        </h2>

        {vehicles.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Nincs még jármű a garázsban. Vegyél fel egyet!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onEdit={handleEditVehice}
                onDelete={handleDeleteVehicle}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
