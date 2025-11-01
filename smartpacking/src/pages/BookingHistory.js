// src/pages/BookingHistory.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/apiClient';


export default function BookingHistory(){
const [bookings, setBookings] = useState([]);
useEffect(()=>{ api.get('/bookings/my').then(r=>setBookings(r.data)).catch(()=>setBookings([])); },[]);
return (
<div className="p-6">
<h1 className="text-2xl font-bold mb-4">My Bookings</h1>
<div className="space-y-3">
{bookings.map(b=> (
<div key={b.bookingId} className="p-3 bg-white rounded shadow">
<p>Slot: {b.slotNumber} at {b.parkingLotName}</p>
<p>Status: {b.status}</p>
<p>Paid: {b.paid ? 'Yes' : 'No'}</p>
</div>
))}
</div>
</div>
);
}