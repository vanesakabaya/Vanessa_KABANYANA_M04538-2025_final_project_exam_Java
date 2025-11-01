import React, { useEffect, useState } from "react";
import axios from "axios";
import StatCard from "../users/StatCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, bookings: 0, revenue: 0, availableSlots: 0 });

  useEffect(() => {
    axios.get("http://localhost:8080/api/admin/stats")
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <StatCard title="Total Users" value={stats.users} />
      <StatCard title="Bookings" value={stats.bookings} />
      <StatCard title="Revenue" value={`$${stats.revenue}`} />
      <StatCard title="Available Slots" value={stats.availableSlots} />
    </div>
  );
}
