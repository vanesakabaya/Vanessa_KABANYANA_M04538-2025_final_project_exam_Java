import React, { useState, useEffect } from "react";
import api from "../../api/apiClient";

const ParkingRates = () => {
  const [rates, setRates] = useState([]);
  const [formData, setFormData] = useState({
    parkingLotId: "",
    slotType: "",
    rateType: "",
    baseRate: "",
    peakHourRate: "",
    peakStartTime: "",
    peakEndTime: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [, setError] = useState("");

  // Fetch all parking rates
  useEffect(() => {
    fetchRates();
  }, []);

  const fetchRates = async () => {
    try {
      const res = await api.get("/parkingRates");
      setRates(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching rates:", err);
      setError("Failed to load parking rates.");
    }
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add or Update rate
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/parkingRates/${editingId}`, formData);
      } else {
        await api.post("/parkingRates", formData);
      }
      fetchRates();
      resetForm();
    } catch (err) {
      console.error("Error saving rate:", err);
      setError("Failed to save parking rate.");
    }
  };

  // Edit rate
  const handleEdit = (rate) => {
    setEditingId(rate.id);
    setFormData({
      parkingLotId: rate.parkingLot?.id || "",
      slotType: rate.slotType || "",
      rateType: rate.rateType || "",
      baseRate: rate.baseRate || "",
      peakHourRate: rate.peakHourRate || "",
      peakStartTime: rate.peakStartTime || "",
      peakEndTime: rate.peakEndTime || "",
    });
  };

  // Delete rate
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this rate?")) {
      try {
        await api.delete(`/parkingRates/${id}`);
        fetchRates();
      } catch (err) {
        console.error("Error deleting rate:", err);
        setError("Failed to delete parking rate.");
      }
    }
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);
    setFormData({
      parkingLotId: "",
      slotType: "",
      rateType: "",
      baseRate: "",
      peakHourRate: "",
      peakStartTime: "",
      peakEndTime: "",
    });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Parking Rate Management</h2>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded-lg shadow-md mb-6"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            name="parkingLotId"
            placeholder="Parking Lot ID"
            value={formData.parkingLotId}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <select
            name="slotType"
            value={formData.slotType}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          >
            <option value="">Select Slot Type</option>
            <option value="CAR">CAR</option>
            <option value="MOTORCYCLE">MOTOCYCLE</option>
            <option value="TRUCK">TRUCK</option>
             <option value="VAN">VAN</option>
              <option value="ELECTRIC_VEHICLE">ELECTRIC_VEHICLE</option>

          </select>
          <select
            name="rateType"
            value={formData.rateType}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          >
            <option value="">Select Rate Type</option>
            <option value="HOURLY">HOURLY</option>
            <option value="DAILY">DAILY</option>
            <option value="WEEKLY">WEEKLY</option>
            <option value="MONTHLY">MONTHLY</option>
          </select>
          <input
            type="number"
            name="baseRate"
            placeholder="Base Rate"
            value={formData.baseRate}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="number"
            name="peakHourRate"
            placeholder="Peak Hour Rate"
            value={formData.peakHourRate}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="time"
            name="peakStartTime"
            placeholder="Peak Start Time"
            value={formData.peakStartTime}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="time"
            name="peakEndTime"
            placeholder="Peak End Time"
            value={formData.peakEndTime}
            onChange={handleChange}
            className="border p-2 rounded"
          />
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {editingId ? "Update Rate" : "Add Rate"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Display Table */}
      <table className="w-full bg-white border-collapse shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Lot</th>
            <th className="border p-2">Slot Type</th>
            <th className="border p-2">Rate Type</th>
            <th className="border p-2">Base Rate</th>
            <th className="border p-2">Peak Rate</th>
            <th className="border p-2">Peak Start</th>
            <th className="border p-2">Peak End</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rates.length > 0 ? (
            rates.map((rate) => (
              <tr key={rate.id} className="hover:bg-gray-50">
                <td className="border p-2">{rate.id}</td>
                <td className="border p-2">
                  {rate.parkingLot?.name || rate.parkingLotId || "N/A"}
                </td>
                <td className="border p-2">{rate.slotType}</td>
                <td className="border p-2">{rate.rateType}</td>
                <td className="border p-2">{rate.baseRate}</td>
                <td className="border p-2">{rate.peakHourRate}</td>
                <td className="border p-2">{rate.peakStartTime}</td>
                <td className="border p-2">{rate.peakEndTime}</td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => handleEdit(rate)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(rate.id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="9"
                className="text-center p-4 text-gray-500"
              >
                No parking rates available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ParkingRates;
