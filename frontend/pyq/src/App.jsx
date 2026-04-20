import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Upload from "./components/Upload";
import Bookmark from "./components/bookmark";
import Browse from "./components/browse";
import Notifications from "./components/notifications";
import Profile from "./components/Profile";
import AdminDashboard from "./components/AdminDashboard";

function LayoutWrapper() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  const isFullScreenPage = [
    "/dashboard",
    "/browse",
    "/bookmarks",
    "/notifications",
    "/upload",
    "/profile",
    "/admin",
  ].includes(location.pathname);

  return (
    <div>
      {/* ✅ Navbar */}
      {!isAuthPage && location.pathname !== "/" && <Navbar />}

      {/* ✅ Wrapper ONLY (no Routes duplication) */}
      <div
        className={
          isAuthPage || isFullScreenPage
            ? "w-full"
            : "min-h-screen bg-gray-100 p-4"
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/bookmarks" element={<Bookmark />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LayoutWrapper />
    </BrowserRouter>
  );
}