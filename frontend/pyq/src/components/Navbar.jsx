import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Browse", path: "/browse" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Bookmarks", path: "/bookmarks" },
];

const BASE_URL = "http://localhost/pyq-backend";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(0);

  // ✅ Load user (REAL-TIME)
  useEffect(() => {
    const loadUser = () => {
      try {
        const stored = localStorage.getItem("user");
        setUser(stored ? JSON.parse(stored) : null);
      } catch {
        setUser(null);
      }
    };

    loadUser();

    // 🔥 Listen globally (important)
    window.addEventListener("storage", loadUser);
    window.addEventListener("userChanged", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("userChanged", loadUser);
    };
  }, []);

  // ✅ Notifications (SAFE)
  useEffect(() => {
    const refreshNotifications = () => {
      if (!user) {
        setNotifications(0);
        return;
      }

      fetch(`${BASE_URL}/get_notifications.php?user_id=${user.id}`)
        .then((res) => res.text()) // safer
        .then((text) => {
          if (!text.startsWith("[") && !text.startsWith("{")) return;

          const data = JSON.parse(text);
          if (Array.isArray(data)) {
            const unread = data.filter((n) => !(n.is_read || n.read)).length;
            setNotifications(unread);
          }
        })
        .catch(() => setNotifications(0));
    };

    refreshNotifications();
    window.addEventListener("notificationsChanged", refreshNotifications);

    return () => {
      window.removeEventListener("notificationsChanged", refreshNotifications);
    };
  }, [user]);

  // ✅ Scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 🔀 Navigation
  const goToUpload = () => {
    if (!user) {
      alert("Login required");
      navigate("/login");
    } else {
      navigate("/upload");
    }
  };

  const goToProfile = () => {
    if (!user) return navigate("/login");
    if (user.role === "admin") return navigate("/admin");
    navigate("/profile");
  };

  // ✅ Force navigation even if already on page
  const handleNavClick = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  // 🚪 Logout (SIMPLIFIED)
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("userChanged")); // 🔥 instant update
    navigate("/login");
  };

  const avatarLetter =
    user?.name?.[0]?.toUpperCase() ||
    user?.email?.[0]?.toUpperCase() ||
    "👤";

  return (
    <nav className="sticky top-0 z-50 w-full">
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/10"
            : "bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-3">

          {/* 🔷 Logo */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center">
              📚
            </div>
            <span className="text-white font-bold">
              PYQ<span className="text-indigo-400">.Portal</span>
            </span>
          </div>

          {/*  Links */}
          <div className="hidden md:flex gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`px-3 py-1 rounded-lg text-sm ${
                  location.pathname === link.path
                    ? "bg-white/10 text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* ⚡ Actions */}
          <div className="flex items-center gap-2">

            <button
              onClick={goToUpload}
              className="hidden md:block px-4 py-2 bg-indigo-600 rounded-lg text-white"
            >
              Upload
            </button>

            {/* 🔔 Notifications */}
            <button
              onClick={() => navigate("/notifications")}
              className="relative w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center"
            >
              🔔
              {notifications > 0 && (
                <span className="absolute top-0 right-0 px-1 text-[10px] bg-red-500 rounded-full">
                  {notifications}
                </span>
              )}
            </button>

            {/* 👤 Avatar */}
            <div
              onClick={goToProfile}
              className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white cursor-pointer"
            >
              {avatarLetter}
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* 📱 Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0f] p-4 flex flex-col gap-3">

          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-white/70"
            >
              {link.label}
            </Link>
          ))}

          <button onClick={goToUpload} className="text-indigo-400">
            Upload
          </button>

          <button onClick={goToProfile} className="text-white">
            {user ? "Profile" : "Login"}
          </button>

          {user && (
            <button onClick={handleLogout} className="text-red-400">
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}