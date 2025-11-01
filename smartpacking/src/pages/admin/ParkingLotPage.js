import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ParkingLotPage() {
  const [parkingLots, setParkingLots] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    location: "",
    address: "",
    city: "",
    zipCode: "",
    latitude: "",
    longitude: "",
    totalSlots: "",
    availableSlots: "",
    operatingHours: "",
    contactNumber: "",
    amenities: "",
    active: true,
  });
  const [editing, setEditing] = useState(false);

  // ✅ Fetch all parking lots
  useEffect(() => {
    fetchParkingLots();
  }, []);

  const fetchParkingLots = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/parking-lots");
      setParkingLots(res.data);
    } catch (error) {
      console.error("Error fetching parking lots:", error);
    }
  };

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`http://localhost:8080/api/parking-lots/${formData.id}`, formData);
      } else {
        await axios.post("http://localhost:8080/api/parking-lots", formData);
      }
      fetchParkingLots();
      setFormData({
        id: "",
        name: "",
        location: "",
        address: "",
        city: "",
        zipCode: "",
        latitude: "",
        longitude: "",
        totalSlots: "",
        availableSlots: "",
        operatingHours: "",
        contactNumber: "",
        amenities: "",
        active: true,
      });
      setEditing(false);
    } catch (error) {
      console.error("Error saving parking lot:", error);
    }
  };

  // ✅ Edit
  const handleEdit = (lot) => {
    setFormData(lot);
    setEditing(true);
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this parking lot?")) {
      try {
        await axios.delete(`http://localhost:8080/api/parking-lots/${id}`);
        fetchParkingLots();
      } catch (error) {
        console.error("Error deleting parking lot:", error);
      }
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">Parking Lots Management</h1>

      {/* 📝 Form */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-2 gap-4">
          {[
            "name",
            "location",
            "address",
            "city",
            "zipCode",
            "latitude",
            "longitude",
            "totalSlots",
            "availableSlots",
            "operatingHours",
            "contactNumber",
            "amenities",
          ].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 capitalize">{field}</label>
              <input
                type="text"
                name={field}
                value={formData[field] || ""}
                onChange={handleChange}
                className="mt-1 p-2 w-full border rounded-md focus:ring focus:ring-blue-200"
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {editing ? "Update Parking Lot" : "Add Parking Lot"}
        </button>
      </form>

      {/* 📋 Table */}
      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead>
          <tr className="bg-blue-100 text-left">
            <th className="py-2 px-4">Name</th>
            <th className="py-2 px-4">Location</th>
            <th className="py-2 px-4">City</th>
            <th className="py-2 px-4">Total Slots</th>
            <th className="py-2 px-4">Available</th>
            <th className="py-2 px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {parkingLots.map((lot) => (
            <tr key={lot.id} className="border-t">
              <td className="py-2 px-4">{lot.name}</td>
              <td className="py-2 px-4">{lot.location}</td>
              <td className="py-2 px-4">{lot.city}</td>
              <td className="py-2 px-4">{lot.totalSlots}</td>
              <td className="py-2 px-4">{lot.availableSlots}</td>
              <td className="py-2 px-4">
                <button
                  onClick={() => handleEdit(lot)}
                  className="text-blue-600 hover:underline mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(lot.id)}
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
