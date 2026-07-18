import { useEffect, useState, type FormEvent } from "react";
import type { Vehicle } from "./VehicleCard";

interface VehicleFormProps {
    onSubmitVehicle: (newVehicle: Vehicle) => void;
    editingVehicle: Vehicle | null;
}

export default function VehicleForm({ onSubmitVehicle, editingVehicle }: VehicleFormProps) {
    const [formData, setFormData] = useState({
        brand: '',
        model: '',
        year: new Date().getFullYear(),
        type: 'Autó' as 'Autó' | 'Motor' | 'Utánfutó'
    });

    useEffect(() => {
        if (editingVehicle) {
            setFormData({
                brand: editingVehicle.brand,
                model: editingVehicle.model,
                year: editingVehicle.year,
                type: editingVehicle.type,
            });
        } else {
            setFormData({
                brand: '',
                model: '',
                year: new Date().getFullYear(),
                type: 'Autó'
            });
        }
    }, [editingVehicle]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        const vehicleToSave: Vehicle = {
            id: editingVehicle ? editingVehicle.id : crypto.randomUUID(),
            brand: formData.brand,
            model: formData.model,
            year: Number(formData.year),
            type: formData.type as 'Autó' | 'Motor' | 'Utánfutó'
        };

        onSubmitVehicle(vehicleToSave);

        setFormData({ brand: '', model: '', year: new Date().getFullYear(), type: 'Autó' });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">{editingVehicle ? 'Jármű szerkesztése' : 'Új jármű hozzáadása'}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Márka</label>
                    <input required type="text" name="brand" value={formData.brand} onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        placeholder="Pl.: Honda" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Modell</label>
                    <input required type="text" name="model" value={formData.model} onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        placeholder="Pl.: VT125 Shadow" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Évjárat</label>
                    <input required type="number" name="year" value={formData.year} onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Típus</label>
                    <select name="type" value={formData.type} onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                        <option value="Autó">Autó</option>
                        <option value="Motor">Motor</option>
                        <option value="Utánfutó">Utánfutó</option>
                    </select>
                </div>
            </div>

            <button type="submit" className="mt-6 w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                {editingVehicle ? 'Módosítások mentése' : 'Mentés a garázsba'}
            </button>
        </form>
    );
}