
import { Outlet } from "react-router";
import Sidebar from "./users/Sidebar";
import Navbar from "../component/Navbar";
export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-64 bg-gray-100 min-h-screen">
      <Navbar />
      <main className="p-6">
       <Outlet />
          
           {/* Child routes will be shown here */}

        </main>
      </div>
    </div>
  );
}