export interface Vehicle {
    id: string;
    brand: string;
    model: string;
    year: number;
    type: 'Autó' | 'Motor' | 'Utánfutó';
}

interface VehicleCardProps {
    vehicle: Vehicle;
    onDelete: (id: string) => void;
    onEdit: (Vehicle: Vehicle) => void;
}

export default function VehicleCard({ vehicle, onDelete, onEdit }: VehicleCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">

            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">
                    {vehicle.brand}
                </h3>
                <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full">
                    {vehicle.type}
                </span>
            </div>

            <div className="px-6 py-4">
                <p className="text-gray-600 text-sm uppercase tracking-wider mb-1">Modell</p>
                <p className="text-lg font-medium text-gray-900 mb-4">{vehicle.model}</p>

                <p className="text-gray-600 text-sm uppercase tracking-wider mb-1">Évjárat</p>
                <p className="text-lg font-medium text-gray-900">{vehicle.year}</p>
            </div>

            <div className="bg-gray-50 px-6 py-3 flex justify-end gap-3">
                <button onClick={() => onEdit(vehicle)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                    Szerkesztés
                </button>
                <button onClick={() => onDelete(vehicle.id)} className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-800 transition-colors">
                    Törlés
                </button>
            </div>

        </div>
    );
}