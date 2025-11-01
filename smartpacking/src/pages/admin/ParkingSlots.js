import React, { useEffect, useState } from "react";
import api from "../../api/apiClient"; // your pre-configured API client

const ParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("http://localhost:8080/api/parking-lots")
      .then((response) => {
        const data = response.data;

        //  Ensure it's always an array
        const lotsData = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
          ? data.data
          : [];

        setSlots(lotsData);
        setLoading(false); //  stop loading after fetch
      })
      .catch((error) => {
        console.error("Error fetching parking lots:", error);
        setSlots([]); // fallback to empty array
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading parking slots...</p>;

  //  Guard against non-array values just in case
  if (!Array.isArray(slots)) {
    return <p>Error: Invalid data format from server.</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Parking Slots</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="bg-white shadow rounded-lg p-4 flex flex-col justify-between"
          >
            <div className="mb-2">
              <p className="font-semibold text-gray-700">Slot: {slot.slotNumber}</p>
              <p>Type: {slot.slotType}</p>
              <p>
                Status:{" "}
                <span
                  className={`ml-1 font-semibold ${
                    slot.status === "AVAILABLE"
                      ? "text-green-600"
                      : slot.status === "OCCUPIED"
                      ? "text-red-600"
                      : slot.status === "RESERVED"
                      ? "text-yellow-600"
                      : "text-gray-500"
                  }`}
                >
                  {slot.status}
                </span>
              </p>
              <p>Floor: {slot.floor}</p>
              <p>Section: {slot.section}</p>
              <p>Price/hour: ${slot.pricePerHour}</p>
            </div>
            <button
              className="bg-blue-600 text-white px-3 py-1 rounded text-sm mt-2"
              onClick={() => alert(`Booking slot ${slot.slotNumber}`)}
            >
              Book Slot
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParkingSlots;

