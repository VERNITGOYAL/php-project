import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [pyqs, setPyqs] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // 🚫 Block non-admin
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }

    // 📥 Fetch all PYQs
    fetch("http://localhost/pyq-backend/get_pyqs.php")
      .then(res => res.json())
      .then(data => setPyqs(data));
  }, []);

  // ❌ DELETE PYQ
  const handleDelete = async (id) => {
    await fetch("http://localhost/pyq-backend/delete_pyq.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    setPyqs(pyqs.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#07070f] text-white p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">👑 Admin Dashboard</h1>

        {pyqs.length === 0 ? (
          <p className="text-white/50">No PYQs found</p>
        ) : (
          pyqs.map(item => (
            <div
              key={item.id}
              className="p-4 mb-4 rounded-xl bg-white/5 border border-white/10"
            >
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-white/50 text-sm">
                {item.subject} • {item.branch} • Year {item.year}
              </p>

              <div className="flex gap-4 mt-3">

                {/* View */}
                <a
                  href={`http://localhost/pyq-backend/${item.file_path}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400"
                >
                  View
                </a>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-400"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}