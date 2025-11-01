import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ParkingSlotPage() {
  const [slots, setSlots] = useState([]);
  const [lots, setLots] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    slotNumber: "",
    parkingLotId: "",
    slotType: "",
    status: "",
    floor: "",
    section: "",
    pricePerHour: "",
  });
  const [editing, setEditing] = useState(false);

  const slotTypes = ["REGULAR", "COMPACT", "LARGE", "HANDICAPPED", "EV_CHARGING"];
  const statuses = ["AVAILABLE", "OCCUPIED", "RESERVED", "MAINTENANCE"];

  //  Fetch slots and lots
  useEffect(() => {
    fetchSlots();
    fetchLots();
  }, []);

  const fetchSlots = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/parking-slots");
      setSlots(res.data);
    } catch (error) {
      console.error("Error fetching slots:", error);
    }
  };

  const fetchLots = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/parking-lots");
      setLots(res.data);
    } catch (error) {
      console.error("Error fetching lots:", error);
    }
  };

  //  Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  //  Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        parkingLot: { id: formData.parkingLotId },
      };

      if (editing) {
        await axios.put(`http://localhost:8080/api/parking-slots/${formData.id}`, payload);
      } else {
        await axios.post("http://localhost:8080/api/parking-slots", payload);
      }

      fetchSlots();
      resetForm();
    } catch (error) {
      console.error("Error saving slot:", error);
    }
  };

  const resetForm = () => {
    setFormData({
      id: "",
      slotNumber: "",
      parkingLotId: "",
      slotType: "",
      status: "",
      floor: "",
      section: "",
      pricePerHour: "",
    });
    setEditing(false);
  };

  //  Edit handler
  const handleEdit = (slot) => {
    setFormData({
      id: slot.id,
      slotNumber: slot.slotNumber,
      parkingLotId: slot.parkingLot?.id || "",
      slotType: slot.slotType,
      status: slot.status,
      floor: slot.floor,
      section: slot.section,
      pricePerHour: slot.pricePerHour,
    });
    setEditing(true);
  };

  //  Delete handler
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this slot?")) {
      try {
        await axios.delete(`http://localhost:8080/api/parking-slots/${id}`);
        fetchSlots();
      } catch (error) {
        console.error("Error deleting slot:", error);
      }
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-blue-700 mb-4">Parking Slots Management</h1>

      {/* 📝 Form Section */}
      <form onSubmit={handleSubmit} className="bg-white shadow-md p-4 rounded-lg mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Slot Number</label>
            <input
              type="text"
              name="slotNumber"
              value={formData.slotNumber}
              onChange={handleChange}
              className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Parking Lot</label>
            <select
              name="parkingLotId"
              value={formData.parkingLotId}
              onChange={handleChange}
              className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
            >
              <option value="">Select Lot</option>
              {lots.map((lot) => (
                <option key={lot.id} value={lot.id}>
                  {lot.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Slot Type</label>
            <select
              name="slotType"
              value={formData.slotType}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            >
              <option value="">Select Type</option>
              {slotTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            >
              <option value="">Select Status</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Floor</label>
            <input
              type="text"
              name="floor"
              value={formData.floor}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Section</label>
            <input
              type="text"
              name="section"
              value={formData.section}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Price Per Hour</label>
            <input
              type="number"
              name="pricePerHour"
              value={formData.pricePerHour}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {editing ? "Update Slot" : "Add Slot"}
        </button>
      </form>

      {/* 📋 Slots Table */}
      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead>
          <tr className="bg-blue-100 text-left">
            <th className="py-2 px-4">Slot Number</th>
            <th className="py-2 px-4">Lot</th>
            <th className="py-2 px-4">Type</th>
            <th className="py-2 px-4">Status</th>
            <th className="py-2 px-4">Floor</th>
            <th className="py-2 px-4">Price</th>
            <th className="py-2 px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot.id} className="border-t">
              <td className="py-2 px-4">{slot.slotNumber}</td>
              <td className="py-2 px-4">{slot.parkingLot?.name}</td>
              <td className="py-2 px-4">{slot.slotType}</td>
              <td className="py-2 px-4">{slot.status}</td>
              <td className="py-2 px-4">{slot.floor}</td>
              <td className="py-2 px-4">{slot.pricePerHour}</td>
              <td className="py-2 px-4">
                <button
                  onClick={() => handleEdit(slot)}
                  className="text-blue-600 hover:underline mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(slot.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
