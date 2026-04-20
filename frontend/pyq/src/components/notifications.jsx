import { useState, useEffect, useMemo } from "react";

const BASE_URL = "http://localhost/pyq-backend";

const STATIC_NOTIFICATIONS = [
  {
    id: 1,
    type: "download",
    message: "Your PDF 'DBMS Mid Sem' was downloaded",
    is_read: 0,
    created_at: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    id: 2,
    type: "upload",
    message: "Your PYQ 'DSA 2023' has been published 🎉",
    is_read: 0,
    created_at: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: 3,
    type: "like",
    message: "You got 5 likes on your upload 🔥",
    is_read: 1,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: 4,
    type: "recommend",
    message: "New Operating Systems Notes available for you",
    is_read: 0,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Safe user parse
  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);

  // 📥 FETCH (FIXED)
  useEffect(() => {
    if (!user) {
      setNotifications(STATIC_NOTIFICATIONS);
      setLoading(false);
      return;
    }

    const fetchNotifications = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/get_notifications.php?user_id=${user.id}`
        );

        const text = await res.text();

        // ❌ If PHP returns HTML error
        if (!text.startsWith("[") && !text.startsWith("{")) {
          throw new Error("Invalid JSON");
        }

        const data = JSON.parse(text);

        if (Array.isArray(data) && data.length > 0) {
          setNotifications(data);
        } else {
          setNotifications(STATIC_NOTIFICATIONS);
        }
      } catch (err) {
        console.error("Backend failed → using static", err);
        setNotifications(STATIC_NOTIFICATIONS);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [user]);

  // ✅ Mark single
  const markAsRead = async (id) => {
    try {
      await fetch(`${BASE_URL}/mark_read.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    } catch (error) {
      console.warn("Failed to mark notification as read", error);
    }

    setNotifications((prev) => {
      const next = prev.map((n) =>
        n.id === id ? { ...n, is_read: 1, read: 1 } : n
      );
      window.dispatchEvent(new Event("notificationsChanged"));
      return next;
    });
  };

  // ✅ Mark all
  const markAllAsRead = async () => {
    try {
      await fetch(`${BASE_URL}/mark_all_read.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user?.id }),
      });
    } catch (error) {
      console.warn("Failed to mark all notifications as read", error);
    }

    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, is_read: 1, read: 1 }));
      window.dispatchEvent(new Event("notificationsChanged"));
      return next;
    });
  };

  // ⏱ Time format
  const formatTime = (time) => {
    const now = new Date();
    const diff = now - new Date(time);

    const m = Math.floor(diff / (1000 * 60));
    const h = Math.floor(diff / (1000 * 60 * 60));
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (m < 60) return `${m}m ago`;
    if (h < 24) return `${h}h ago`;
    return `${d}d ago`;
  };

  // 🔥 ICONS (UPDATED TYPES)
  const icon = (type) => {
    switch (type) {
      case "upload":
        return "📤";
      case "download":
        return "⬇️";
      case "like":
        return "❤️";
      case "recommend":
        return "✨";
      default:
        return "🔔";
    }
  };

  const unread = notifications.filter((n) => !(n.is_read || n.read)).length;

  // ⏳ LOADING
  if (loading) {
    return (
      <div className="min-h-screen bg-[#07070f] text-white flex items-center justify-center">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07070f] text-white p-6">

      {/* 🔥 Header */}
      <div className="flex justify-between mb-6 items-center">
        <h1 className="text-2xl font-bold">🔔 Notifications</h1>

        {unread > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 bg-indigo-600 rounded-lg hover:scale-105 transition"
          >
            Mark all read ({unread})
          </button>
        )}
      </div>

      {/* ❌ EMPTY */}
      {notifications.length === 0 ? (
        <p className="text-white/50 text-center mt-10">
          No notifications yet
        </p>
      ) : (
        notifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 mb-3 rounded-xl border transition hover:scale-[1.01] ${
              n.is_read
                ? "bg-white/5 border-white/10"
                : "bg-indigo-500/10 border-indigo-500/30"
            }`}
          >
            <div className="flex gap-3 items-start">

              {/* ICON */}
              <div className="text-xl">{icon(n.type)}</div>

              {/* CONTENT */}
              <div className="flex-1">
                <p className={!n.is_read ? "font-semibold" : ""}>
                  {n.message}
                </p>

                <p className="text-xs text-white/50 mt-1">
                  {formatTime(n.created_at)}
                </p>
              </div>

              {/* ACTION */}
              {!n.is_read && (
                <button
                  onClick={() => markAsRead(n.id)}
                  className="text-indigo-400 text-sm hover:underline"
                >
                  Mark
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}