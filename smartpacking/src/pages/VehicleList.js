import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all vehicles
  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/vehicles");
      setVehicles(response.data);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    } finally {
      setLoading(false);
    }
  };

  // Delete vehicle
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/vehicles/${id}`);
      alert("Vehicle deleted successfully!");
      fetchVehicles();
    } catch (error) {
      console.error("Error deleting vehicle:", error);
      alert("Failed to delete vehicle.");
    }
  };

  if (loading) {
    return <div className="text-center mt-6 text-gray-600">Loading vehicles...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-blue-700">Vehicles</h2>
        <Link
          to="/dashboard/vehicles/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Vehicle
        </Link>
      </div>

      {vehicles.length === 0 ? (
        <p className="text-gray-600 text-center py-6">No vehicles found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">#</th>
                <th className="p-2 border">License Plate</th>
                <th className="p-2 border">Make</th>
                <th className="p-2 border">Model</th>
                <th className="p-2 border">Color</th>
                <th className="p-2 border">Type</th>
                <th className="p-2 border">Primary</th>
                <th className="p-2 border">Created</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v, index) => (
                <tr key={v.id} className="text-center hover:bg-gray-50">
                  <td className="p-2 border">{index + 1}</td>
                  <td className="p-2 border">{v.licensePlate}</td>
                  <td className="p-2 border">{v.make}</td>
                  <td className="p-2 border">{v.model}</td>
                  <td className="p-2 border">{v.color}</td>
                  <td className="p-2 border">{v.vehicleType}</td>
                  <td className="p-2 border">
                    {v.primary ? (
                      <span className="text-green-600 font-semibold">Yes</span>
                    ) : (
                      <span className="text-gray-500">No</span>
                    )}
                  </td>
                  <td className="p-2 border">
                    {new Date(v.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-2 border space-x-2">
                    <Link
                      to={`/dashboard/vehicles/edit/${v.id}`}
                      className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(v.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
