// src/pages/BookingPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/apiClient';


export default function BookingPage(){
const { slotId } = useParams();
const [booking, setBooking] = useState(null);
useEffect(()=>{ api.get(`/slots/${slotId}`).then(r=>setBooking(r.data)).catch(()=>{}); },[slotId]);
return (
<div className="p-6">
<h1 className="text-xl font-bold">Confirm Booking</h1>
{booking? (
<div className="mt-4 bg-white p-4 rounded shadow">
<p>Slot: {booking.slotNumber}</p>
<p>Lot: {booking.parkingLotName}</p>
<button onClick={async ()=>{ const res=await api.post('/bookings',{slotId}); window.location.href=`/payment/${res.data.bookingId}` }} className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded">Confirm & Pay</button>
</div>
): <p>Loading...</p>}
</div>
);
}