import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import AlurKerjaPage from "../pages/public/AlurKerjaPage";
import FiturPage from "../pages/public/FiturPage";
import HomePage from "../pages/public/HomePage";
import MasalahPage from "../pages/public/MasalahPage";
import PenggunaPage from "../pages/public/PenggunaPage";
import SdgsPage from "../pages/public/SdgsPage";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("gizidesa_token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function PublicOnlyRoute({ children }) {
  const token = localStorage.getItem("gizidesa_token");

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/masalah" element={<MasalahPage />} />
      <Route path="/fitur" element={<FiturPage />} />
      <Route path="/pengguna" element={<PenggunaPage />} />
      <Route path="/alur-kerja" element={<AlurKerjaPage />} />
      <Route path="/sdgs" element={<SdgsPage />} />

      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <Login />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;