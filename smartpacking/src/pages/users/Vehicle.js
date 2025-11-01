import { useState } from "react";
import axios from "axios";

export default function VehicleForm() {
  const [formData, setFormData] = useState({
    userId: "",            // will be linked to user
    licensePlate: "",
    make: "",
    model: "",
    color: "",
    vehicleType: "",
    isPrimary: false,
  });

  const vehicleTypes = ["CAR", "MOTORCYCLE", "SUV", "TRUCK", "VAN"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Example API call (adjust URL to your backend endpoint)
      const response = await axios.post("http://localhost:8080/api/vehicles", formData);
      alert("Vehicle registered successfully!");
      console.log(response.data);
    } catch (error) {
      console.error("Error saving vehicle:", error);
      alert("Failed to register vehicle.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Register Vehicle</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* User ID (optional - depends on your backend auth) */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">User ID</label>
          <input
            type="text"
            name="userId"
            value={formData.userId}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter user ID"
          />
        </div>

        {/* License Plate */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">License Plate</label>
          <input
            type="text"
            name="licensePlate"
            value={formData.licensePlate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. RAB 123 C"
            required
          />
        </div>

        {/* Make */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Make</label>
          <input
            type="text"
            name="make"
            value={formData.make}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. Toyota"
            required
          />
        </div>

        {/* Model */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Model</label>
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. Corolla"
            required
          />
        </div>

        {/* Color */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Color</label>
          <input
            type="text"
            name="color"
            value={formData.color}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. White"
            required
          />
        </div>

        {/* Vehicle Type */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Vehicle Type</label>
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          >
            <option value="">-- Select Type --</option>
            {vehicleTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Is Primary Vehicle */}
        <div className="flex items-center">
          <input
            type="checkbox"
            name="isPrimary"
            checked={formData.isPrimary}
            onChange={handleChange}
            className="mr-2"
          />
          <label className="text-gray-700 font-medium">Set as Primary Vehicle</label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Save Vehicle
        </button>
      </form>
    </div>
  );
}
