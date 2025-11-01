import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function BookingList() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/bookings");
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this booking?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/bookings/${id}`);
      alert("Booking deleted!");
      fetchBookings();
    } catch (error) {
      console.error("Error deleting booking:", error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-blue-700">Bookings</h2>
        <Link
          to="/dashboard/bookings/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Booking
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">#</th>
              <th className="p-2 border">Booking No</th>
              <th className="p-2 border">User</th>
              <th className="p-2 border">Slot</th>
              <th className="p-2 border">Vehicle</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={b.id} className="text-center hover:bg-gray-50">
                <td className="border p-2">{i + 1}</td>
                <td className="border p-2">{b.bookingNumber}</td>
                <td className="border p-2">{b.user?.id || b.userId}</td>
                <td className="border p-2">{b.parkingSlot?.id || b.parkingSlotId}</td>
                <td className="border p-2">{b.vehicle}</td>
                <td
                  className={`border p-2 font-semibold ${
                    b.status === "CONFIRMED"
                      ? "text-green-600"
                      : b.status === "CANCELLED"
                      ? "text-red-600"
                      : "text-gray-600"
                  }`}
                >
                  {b.status}
                </td>
                <td className="border p-2">{b.totalAmount}</td>
                <td className="border p-2 space-x-2">
                  <Link
                    to={`/dashboard/bookings/edit/${b.id}`}
                    className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(b.id)}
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
    </div>
  );
}
