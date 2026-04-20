import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    branch: "",
    year: "",
    semester: "",
    college: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword ||
      !form.branch ||
      !form.year ||
      !form.semester
    ) {
      alert("⚠️ Please fill all required fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("❌ Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost/pyq-backend/register.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          branch: form.branch,
          year: form.year,
          semester: form.semester,
          college: form.college,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server returned non-JSON response. Check backend.");
      }

      const text = await res.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch (parseErr) {
        console.error("Register JSON parse failed:", parseErr, text);
        throw new Error("Invalid JSON response from backend.");
      }

      if (data.status === "registered" || data.message === "Account created successfully") {
        alert("🎉 Registration Successful!");
        navigate("/login");
      } else if (data.error) {
        alert(data.error);
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (err) {
      console.error("Registration error:", err);
      alert(`Registration failed: ${err.message}`);
    }

    setLoading(false);
  };

  // Shared select className
  const selectClass =
    "px-4 py-2 rounded-xl bg-[#1a1a2e] text-white border border-white/20 appearance-none cursor-pointer";

  return (
    <div className="min-h-screen bg-[#07070f] flex items-center justify-center">

      {/* Glow background */}
      <div className="absolute w-[300px] h-[400px] bg-indigo-500/20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[300px] h-[300px] bg-violet-500/20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-lg p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">

        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Create Account 🚀
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Name */}
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="col-span-2 px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20"
          />

          {/* Email */}
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="col-span-2 px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20"
          />

          {/* Password */}
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20"
          />

          {/* Confirm Password */}
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleChange}
            className="px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20"
          />

          {/* Branch */}
          <select name="branch" onChange={handleChange} className={selectClass}>
            <option value="" className="bg-[#1a1a2e] text-white">Select Branch</option>
            <option className="bg-[#1a1a2e] text-white">CSE</option>
            <option className="bg-[#1a1a2e] text-white">IT</option>
            <option className="bg-[#1a1a2e] text-white">ECE</option>
            <option className="bg-[#1a1a2e] text-white">ME</option>
            <option className="bg-[#1a1a2e] text-white">CE</option>
          </select>

          {/* Year */}
          <select name="year" onChange={handleChange} className={selectClass}>
            <option value="" className="bg-[#1a1a2e] text-white">Year</option>
            <option className="bg-[#1a1a2e] text-white">1</option>
            <option className="bg-[#1a1a2e] text-white">2</option>
            <option className="bg-[#1a1a2e] text-white">3</option>
            <option className="bg-[#1a1a2e] text-white">4</option>
          </select>

          {/* Semester */}
          <select name="semester" onChange={handleChange} className={selectClass}>
            <option value="" className="bg-[#1a1a2e] text-white">Semester</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={s} className="bg-[#1a1a2e] text-white">
                {s}
              </option>
            ))}
          </select>

          {/* College */}
          <input
            name="college"
            placeholder="College Name"
            onChange={handleChange}
            className="px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20"
          />
        </div>

        {/* Button */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full mt-6 py-2.5 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 to-violet-500 hover:scale-[1.02] transition"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {/* Login link */}
        <p className="text-center text-sm text-white/50 mt-5">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-indigo-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}