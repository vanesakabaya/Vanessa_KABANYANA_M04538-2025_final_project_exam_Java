import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-900 text-white flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-8">KIGALI-CITY -SMART - PARKING</h1>
      <nav className="flex flex-col gap-3">
        {/* <Link to="/admin/dashboard" className="hover:bg-blue-700 p-2 rounded">Dashboard</Link> */}
         {/* <Link to="/admin/parking-lots" className="hover:bg-blue-700 p-2 rounded">Parking Lots</Link> */}
        {/* <Link to="/admin/bookings" className="hover:bg-blue-700 p-2 rounded">Bookings</Link> */}
        <Link to="/payments" className="hover:bg-blue-700 p-2 rounded">Payments</Link>
        <Link to="/users" className="hover:bg-blue-700 p-2 rounded">Users</Link>
        {/* <Link to="/admin/reports" className="hover:bg-blue-700 p-2 rounded">Reports</Link> */}
        <Link to="vehicle" className="hover:bg-blue-700 p-2 rounded">Vehicle</Link>
        {/* <Link to="/admin/vehiclelist" className="hover:bg-blue-700 p-2 rounded">All Vehicles </Link> */}

        {/* <Link to="/admin/payment" className="hover:bg-blue-700 p-2 rounded">Payment </Link> */}
       {/* <Link to="/admin/paymentlist" className="hover:bg-blue-700 p-2 rounded">Payment list </Link> */}
     
       <Link to="/bookings/new" className="hover:bg-blue-700 p-2 rounded">Booking</Link>
       {/* <Link to="/bookings/edit/:id" className="hover:bg-blue-700 p-2 rounded"> Edite Booking </Link> */}
      <Link to="/parkinglot" className="hover:bg-blue-700 p-2 rounded">parking lots </Link>
       <Link to="/parkingslot" className="hover:bg-blue-700 p-2 rounded">Parking Slot </Link>  
       <Link to="/parkingrate" className="hover:bg-blue-700 p-2 rounded">Parking Rate </Link>  


        
      
      </nav>
    </div>
  );
}
