import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Donation from "./pages/Donation";
import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Volunteers from "./pages/Volunteers";
import Donations from "./pages/Donations";
import Gallery from "./pages/Gallery";
import Settings from "./pages/Settings";

import AdminLayout from "./components/AdminLayout";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      {/* ================= PUBLIC ROUTES ================= */}

      <Route path="/" element={<Home />} />

      <Route path="/donate" element={<Donation />} />

      <Route path="/login" element={<Login />} />

      {/* ================= ADMIN ROUTES ================= */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route index element={<Dashboard />} />

        {/* Contact Messages */}
        <Route path="messages" element={<Admin />} />

        {/* Volunteers */}
        <Route path="volunteers" element={<Volunteers />} />

        {/* Donations */}
        <Route path="donations" element={<Donations />} />

        {/* Gallery */}
        <Route path="gallery" element={<Gallery />} />

        {/* Settings */}
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* ================= 404 ================= */}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
