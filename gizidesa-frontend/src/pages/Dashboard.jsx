import { Navigate } from "react-router-dom";
import AdminDashboard from "./admin/AdminDashboard";
import BidanDashboard from "./bidan/BidanDashboard";
import KaderDashboard from "./kader/KaderDashboard";

function Dashboard() {
  const savedUser = localStorage.getItem("gizidesa_user");
  const token = localStorage.getItem("gizidesa_token");

  if (!token || !savedUser) {
    return <Navigate to="/login" replace />;
  }

  let user = null;

  try {
    user = JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("gizidesa_user");
    localStorage.removeItem("gizidesa_token");
    return <Navigate to="/login" replace />;
  }

  if (user.role === "admin_desa") {
    return <AdminDashboard />;
  }

  if (user.role === "bidan_desa") {
    return <BidanDashboard />;
  }

  if (user.role === "kader_posyandu") {
    return <KaderDashboard />;
  }

  localStorage.removeItem("gizidesa_user");
  localStorage.removeItem("gizidesa_token");

  return <Navigate to="/login" replace />;
}

export default Dashboard;