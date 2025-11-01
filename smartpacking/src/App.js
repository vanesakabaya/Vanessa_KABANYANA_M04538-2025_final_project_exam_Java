import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleProtectedRoute from "./routes/RoleProtectedRoute";
import Login from "./pages/Login2";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./pages/DashboardLayout";
import ParkingLots from "./pages/admin/ParkingLots";
import ParkingSlots from "./pages/admin/ParkingSlots";
import PaymentPage from "./pages/PaymentPage";
import Reports from "./pages/Reports.js";
import Sidebar from "./pages/users/Sidebar";
import Home from "./pages/Home";
import VehicleForm from "./pages/users/Vehicle";
import VehicleList from "./pages/VehicleList";
import PaymentList from "./pages/PaymentList";
import BookingForm from "./pages/BookingForm";
import BookingList from "./pages/BookingList";
import BookingPage from "./pages/Bookingpage";
import ParkingLotPage from "./pages/admin/ParkingLotPage";
import ParkingSlotPage from "./pages/admin/ParkingSlotPage";
import ParkingRates from "./pages/admin/ParkingRates";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />

        {/* Protected routes - for any logged-in user */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          {/* All logged-in users can access these */}
          <Route path="parking-lots" element={<ParkingLots />} />
          <Route path="slots/:lotId" element={<ParkingSlots />} />
          <Route path="payments" element={<PaymentPage />} />
          <Route path="/dashboard/bookings" element={<BookingList />} />
          <Route path="/bookings/new" element={<BookingForm />} />
          <Route path="/bookings/edit/:id" element={<BookingForm />} />
          <Route path="/parkinglot" element={<ParkingLotPage />} />
          <Route path="/parkingslot" element={<ParkingSlotPage />} />
          <Route path="/users" element={<Register/>} />
          <Route path="/parkingrate" element={<ParkingRates/>} />
          <Route path="vehicle" element={<VehicleForm />} />
          {/* Admin-only section */}
          <Route
            path="admin"
            element={
              <RoleProtectedRoute allowedRoles={["Admin"]}>
                <DashboardLayout />
              </RoleProtectedRoute>
            }

          >
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<Home />} />
            <Route path="parking-lots" element={<ParkingLots />} />
            <Route path="bookings" element={<BookingPage />} />
            {/* <Route path="users" element={<Register />} /> */}
            <Route path="reports" element={<Reports />} />
            <Route path="sidebar" element={<Sidebar />} />
            <Route path="vehicle" element={<VehicleForm />} />
            <Route path="vehiclelist" element={<VehicleList />} />
            {/* <Route path="payment" element={<PaymentForm />} /> */}
            <Route path="paymentlist" element={<PaymentList />} />
            <Route path="parkingrate" element={<ParkingRates />} />
          </Route>

          {/* Manager-only route */}
          <Route
            path="manager"
            element={
              <RoleProtectedRoute allowedRoles={["Manager"]}>
                <Reports />
              </RoleProtectedRoute>
            }
          />

          {/* Supervisor-only route */}
          <Route
            path="supervisor"
            element={
              <RoleProtectedRoute allowedRoles={["Supervisor"]}>
                <ParkingSlots />
              </RoleProtectedRoute>
            }
          />
<Route
  path="parking-rates"
  element={
    <RoleProtectedRoute allowedRoles={["Admin", "Manager"]}>
      <ParkingRates />
    </RoleProtectedRoute>
  }
/>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
