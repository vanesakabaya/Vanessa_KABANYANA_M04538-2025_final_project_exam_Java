import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState({
    bookingNumber: "",
    userId: "",
    parkingSlotId: "",
    vehicle: "CAR",
    startTime: "",
    endTime: "",
    actualCheckIn: "",
    actualCheckOut: "",
    status: "PENDING",
    totalAmount: "",
    durationHours: "",
    qrCode: "",
    specialRequests: "",
  });

  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      axios
        .get(`http://localhost:8080/api/bookings/${id}`)
        .then((res) => setBooking(res.data))
        .catch((err) => console.error("Error loading booking:", err));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBooking({ ...booking, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://localhost:8080/api/bookings/${id}`, booking);
        alert("Booking updated successfully!");
      } else {
        await axios.post("http://localhost:8080/api/bookings", booking);
        alert("Booking created successfully!");
      }
      navigate("/dashboard/bookings");
    } catch (error) {
      console.error("Error saving booking:", error);
      alert("Failed to save booking!");
    }
  };

  const bookingStatuses = ["PENDING", "CONFIRMED", "ACTIVE", "COMPLETED", "CANCELLED", "NO_SHOW"];
  const vehicleTypes = ["CAR", "MOTORCYCLE", "SUV", "TRUCK", "VAN"];

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        {isEdit ? "Edit Booking" : "Add Booking"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Booking Number */}
        <div>
          <label className="block font-medium mb-1">Booking Number</label>
          <input
            name="bookingNumber"
            value={booking.bookingNumber}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            required
          />
        </div>

        {/* User and Slot */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">User ID</label>
            <input
              name="userId"
              value={booking.userId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Parking Slot ID</label>
            <input
              name="parkingSlotId"
              value={booking.parkingSlotId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
        </div>

        {/* Vehicle Type */}
        <div>
          <label className="block font-medium mb-1">Vehicle Type</label>
          <select
            name="vehicle"
            value={booking.vehicle}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            {vehicleTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Time Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Start Time</label>
            <input
              type="datetime-local"
              name="startTime"
              value={booking.startTime}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">End Time</label>
            <input
              type="datetime-local"
              name="endTime"
              value={booking.endTime}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="block font-medium mb-1">Status</label>
          <select
            name="status"
            value={booking.status}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            {bookingStatuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Total + Duration */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Total Amount</label>
            <input
              type="number"
              name="totalAmount"
              value={booking.totalAmount}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Duration (hours)</label>
            <input
              type="number"
              name="durationHours"
              value={booking.durationHours}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>
        </div>

        {/* QR Code + Notes */}
        <div>
          <label className="block font-medium mb-1">QR Code</label>
          <input
            name="qrCode"
            value={booking.qrCode}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Special Requests</label>
          <textarea
            name="specialRequests"
            value={booking.specialRequests}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        {/* Save */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          {isEdit ? "Update Booking" : "Save Booking"}
        </button>
      </form>
    </div>
  );
}
