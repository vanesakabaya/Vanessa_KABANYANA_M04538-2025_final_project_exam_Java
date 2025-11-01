import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/apiClient";

export default function ParkingSlots() {
  const { lotId } = useParams();
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    api.get(`/parking-lots/${lotId}/slots`)
      .then((res) => setSlots(res.data))
      .catch(console.error);
  }, [lotId]);

  const handleBooking = async (slotId) => {
    await api.post("/bookings", { slotId });
    alert("Slot booked!");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Slots in this Parking Lot</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className={`p-4 rounded shadow ${
              slot.status === "AVAILABLE" ? "bg-green-100" : "bg-red-100"
            }`}
          >
            <h3>Slot {slot.number}</h3>
            <p>Type: {slot.slotType}</p>
            <button
              onClick={() => handleBooking(slot.id)}
              disabled={slot.status !== "AVAILABLE"}
              className="mt-2 px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
            >
              Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
