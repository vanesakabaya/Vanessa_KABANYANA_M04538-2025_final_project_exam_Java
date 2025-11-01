import React, { useState, useEffect } from "react";
import { Car, Clock, MapPin, LogOut, X } from "lucide-react"; // icon imports
import { getAuthHeaders } from "../utils/auth"; // make sure this file exists
import { API_BASE_URL } from "../utils/constants";


// Customer Dashboard
// eslint-disable-next-line no-unused-vars
const CustomerDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('browse');
  const [parkingLots, setParkingLots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [, setSelectedLot] = useState(null);
  const [slots, setSlots] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    vehicleId: '',
    slotId: '',
    startTime: '',
    endTime: ''
  });

  useEffect(() => {
    loadParkingLots();
    loadBookings();
    loadVehicles();
  }, []);

  const loadParkingLots = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/parking-lots/available`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      setParkingLots(data);
    } catch (error) {
      console.error('Error loading parking lots:', error);
    }
  };

  const loadBookings = async () => {
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${API_BASE_URL}/bookings/user/${userId}`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  const loadVehicles = async () => {
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${API_BASE_URL}/vehicles/user/${userId}`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      setVehicles(data);
    } catch (error) {
      console.error('Error loading vehicles:', error);
    }
  };

  const loadSlots = async (lotId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/parking-slots/parking-lot/${lotId}/available`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      setSlots(data);
    } catch (error) {
      console.error('Error loading slots:', error);
    }
  };

  const handleSelectLot = (lot) => {
    setSelectedLot(lot);
    loadSlots(lot.id);
    setShowBookingModal(true);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          user: { id: localStorage.getItem('userId') },
          parkingSlot: { id: bookingForm.slotId },
          vehicle: { id: bookingForm.vehicleId },
          startTime: bookingForm.startTime,
          endTime: bookingForm.endTime
        })
      });

      if (response.ok) {
        alert('Booking successful!');
        setShowBookingModal(false);
        loadBookings();
        setBookingForm({ vehicleId: '', slotId: '', startTime: '', endTime: '' });
      }
    } catch (error) {
      alert('Booking failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Car className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">Smart Parking</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {user.username}!</span>
            <button onClick={onLogout} className="flex items-center space-x-2 text-red-600 hover:text-red-700">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex space-x-4 border-b">
          <button
            onClick={() => setActiveTab('browse')}
            className={`pb-4 px-4 font-medium ${activeTab === 'browse' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
          >
            Browse Parking
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-4 px-4 font-medium ${activeTab === 'bookings' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
          >
            My Bookings
          </button>
          <button
            onClick={() => setActiveTab('vehicles')}
            className={`pb-4 px-4 font-medium ${activeTab === 'vehicles' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
          >
            My Vehicles
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'browse' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parkingLots.map((lot) => (
              <div key={lot.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <MapPin className="w-16 h-16 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{lot.name}</h3>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {lot.address}, {lot.city}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {lot.operatingHours}
                    </div>
                    <div className="flex items-center">
                      <Car className="w-4 h-4 mr-2" />
                      {lot.availableSlots} / {lot.totalSlots} slots available
                    </div>
                  </div>
                  <button
                    onClick={() => handleSelectLot(lot)}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Booking #{booking.bookingNumber}</h3>
                    <p className="text-gray-600 mt-2">Slot: {booking.parkingSlot?.slotNumber}</p>
                    <p className="text-gray-600">Start: {new Date(booking.startTime).toLocaleString()}</p>
                    <p className="text-gray-600">End: {new Date(booking.endTime).toLocaleString()}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                    booking.status === 'ACTIVE' ? 'bg-blue-100 text-blue-800' :
                    booking.status === 'COMPLETED' ? 'bg-gray-100 text-gray-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">${booking.totalAmount}</span>
                  {booking.status === 'CONFIRMED' && (
                    <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'vehicles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <Car className="w-12 h-12 text-blue-600" />
                  {vehicle.isPrimary && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Primary</span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-800">{vehicle.make} {vehicle.model}</h3>
                <p className="text-gray-600 mt-2">License: {vehicle.licensePlate}</p>
                <p className="text-gray-600">Color: {vehicle.color}</p>
                <p className="text-gray-600">Type: {vehicle.vehicleType}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Book Parking Slot</h2>
              <button onClick={() => setShowBookingModal(false)} className="text-gray-600 hover:text-gray-800">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Vehicle</label>
                <select
                  value={bookingForm.vehicleId}
                  onChange={(e) => setBookingForm({ ...bookingForm, vehicleId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">Choose a vehicle</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>{v.make} {v.model} - {v.licensePlate}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Slot</label>
                <select
                  value={bookingForm.slotId}
                  onChange={(e) => setBookingForm({ ...bookingForm, slotId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">Choose a slot</option>
                  {slots.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.slotNumber} - {s.slotType} (${s.pricePerHour}/hr)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                <input
                  type="datetime-local"
                  value={bookingForm.startTime}
                  onChange={(e) => setBookingForm({ ...bookingForm, startTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                <input
                  type="datetime-local"
                  value={bookingForm.endTime}
                  onChange={(e) => setBookingForm({ ...bookingForm, endTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
