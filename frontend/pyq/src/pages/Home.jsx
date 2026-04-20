import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 10000, display: "10K+", divisor: 1000, suffix: "K+", label: "Students" },
  { value: 50000, display: "50K+", divisor: 1000, suffix: "K+", label: "Questions" },
  { value: 200,   display: "200+", divisor: 1,    suffix: "+",  label: "Colleges" },
  { value: 98,    display: "98%",  divisor: 1,    suffix: "%",  label: "Free" },
];

const TAGS = [
  "Mathematics", "Physics", "Data Structures", "GATE", "Chemistry",
  "Algorithms", "Networks", "Operating Systems", "Thermodynamics", "UPSC",
  "Calculus", "Digital Logic", "Compiler Design", "Electromagnetics",
];

function useCountUp(target, duration = 1800, delay = 0, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        setCount(Math.round(target * ease));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(timer);
  }, [active, target, duration, delay]);
  return count;
}

function StatCell({ stat, index, active }) {
  const raw = useCountUp(stat.value, 1800, index * 120, active);
  const formatted =
    stat.divisor > 1
      ? (raw / stat.divisor).toFixed(0) + stat.suffix
      : raw + stat.suffix;

  return (
    <div className="flex-1 text-center py-3 border-r border-white/10 last:border-none">
      <div className="text-white font-bold">{formatted}</div>
      <div className="text-xs text-white/40 uppercase">{stat.label}</div>
    </div>
  );
}

export default function Home() {
  const canvasRef = useRef(null);
  const statsRef = useRef(null);
  const [statsActive, setStatsActive] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      o: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.o})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsActive(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#07070f] flex items-center justify-center overflow-hidden font-sans">

      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      <div className="absolute w-[600px] h-[600px] bg-purple-700/20 rounded-full blur-[90px] top-[-200px] right-[-150px] animate-pulse" />
      <div className="absolute w-[500px] h-[500px] bg-green-400/10 rounded-full blur-[90px] bottom-[-180px] left-[-100px] animate-pulse" />
      <div className="absolute w-[300px] h-[300px] bg-pink-400/10 rounded-full blur-[90px] top-[40%] left-[55%] animate-pulse" />

      <div className="relative z-10 max-w-3xl w-full px-6 text-center flex flex-col items-center">

        {/* Badge */}
        <div className="flex items-center gap-2 px-4 py-1 rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-300 text-xs uppercase mb-4 animate-fade-up">
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
          Now serving 10,000+ students
        </div>

        {/* Heading */}
        <h1 className="text-white font-extrabold text-4xl md:text-6xl leading-tight mb-4 animate-fade-up [animation-delay:100ms]">
          Share. Learn.<br />
          <span className="bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">
            Succeed Together.
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-white/50 max-w-md mb-6 animate-fade-up [animation-delay:200ms]">
          The ultimate platform to upload, discover, and share Previous Year Questions.
          Built for students, by students.
        </p>

        {/* Animated Stats Bar */}
        <div
          ref={statsRef}
          className="flex w-full max-w-xl border border-white/10 rounded-xl bg-white/5 overflow-hidden mb-6 animate-fade-up [animation-delay:300ms]"
        >
          {STATS.map((s, i) => (
            <StatCell key={s.label} stat={s} index={i} active={statsActive} />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 flex-wrap justify-center mb-5 animate-fade-up [animation-delay:400ms]">
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg hover:scale-105 transition"
          >
            Login to Explore →
          </Link>

          {/* ✅ New: Guest access button */}
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-3 rounded-xl border border-green-400/30 text-green-400 bg-green-400/8 hover:bg-green-400/15 hover:scale-[1.03] transition font-semibold"
          >
            Continue as Guest ↗
          </button>
        </div>

        {/* Trust */}
        <div className="flex gap-6 text-white/40 text-sm flex-wrap justify-center animate-fade-up [animation-delay:500ms]">
          {["Free forever", "No ads", "Community verified"].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center rounded-full border border-green-400 text-green-400 text-xs">
                ✓
              </span>
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling Tags */}
      <div className="absolute bottom-4 w-full overflow-hidden">
        <div className="flex gap-3 animate-[scroll_30s_linear_infinite] w-max px-4">
          {[...TAGS, ...TAGS].map((tag, i) => (
            <span
              key={i}
              className="px-4 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-white/40 whitespace-nowrap hover:text-purple-300 transition"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}