import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost/pyq-backend/";

const IconUpload    = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const IconFile      = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconCheck     = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconX         = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconSpinner   = () => <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.25"/><path d="M12 2a10 10 0 0110 10" strokeLinecap="round"/></svg>;

const DOC_TYPES = [
  { value: "PYQ",       label: "Previous Year Paper", color: "indigo" },
  { value: "Notes",     label: "Notes",               color: "emerald" },
  { value: "Syllabus",  label: "Syllabus",            color: "amber"  },
  { value: "Assignment",label: "Assignment",           color: "blue"   },
  { value: "Lab",       label: "Lab Manual",          color: "pink"   },
  { value: "Other",     label: "Other",               color: "gray"   },
];

const TYPE_STYLES = {
  indigo: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
  emerald:"bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  amber:  "bg-amber-500/10  text-amber-300  border-amber-500/20",
  blue:   "bg-blue-500/10   text-blue-300   border-blue-500/20",
  pink:   "bg-pink-500/10   text-pink-300   border-pink-500/20",
  gray:   "bg-white/[0.06]  text-white/50   border-white/10",
};

const inputCls = "w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white placeholder:text-white/28 text-[13.5px] focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/[0.05] transition-all";
const selectCls = "w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a2e] border border-white/[0.09] text-white text-[13.5px] focus:outline-none focus:border-indigo-500/50 transition-all appearance-none cursor-pointer";
const labelCls  = "block text-[12px] font-medium text-white/40 mb-1.5 tracking-wide uppercase";

// Toast Component with animations
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className="animate-toast-slide-up pointer-events-auto">
        <div className={`rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-3 border backdrop-blur-xl ${
          type === "success" 
            ? "bg-emerald-500/90 border-emerald-400/50 text-white" 
            : "bg-red-500/90 border-red-400/50 text-white"
        }`}>
          {type === "success" ? (
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center animate-bounce-in">
              <IconCheck />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center animate-bounce-in">
              <IconX />
            </div>
          )}
          <div>
            <p className="font-semibold text-sm">
              {type === "success" ? "Success!" : "Error!"}
            </p>
            <p className="text-sm opacity-95">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Upload() {
  const navigate = useNavigate();
  const [file, setFile]         = useState(null);
  const [loading, setLoading]   = useState(false);
  const [user, setUser]         = useState(null);
  const [isChecking, setIsChecking] = useState(true);
  const [toast, setToast]       = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const [form, setForm] = useState({
    title: "", subject: "", courseName: "", courseCode: "",
    branch: "", year: "", semester: "", type: "PYQ",
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) { setUser(JSON.parse(stored)); setIsChecking(false); }
      else navigate("/login");
    } catch { navigate("/login"); }
  }, [navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleDrop = (e) => {
    e.preventDefault(); 
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f?.type === "application/pdf") {
      setFile(f);
    } else if (f) {
      setToast({ message: "Only PDF files are allowed", type: "error" });
    }
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const handleUpload = async () => {
    if (!file || !form.title || !form.courseName || !form.courseCode) {
      showToast("Please fill all required fields and select a PDF file", "error");
      return;
    }
    
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("user_id", user.id);
    Object.keys(form).forEach(k => formData.append(k, form[k]));

    try {
      const res = await fetch(`${BASE_URL}upload.php`, { method: "POST", body: formData });
      
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      
      const ct = res.headers.get("content-type");
      if (!ct?.includes("application/json")) {
        throw new Error("Server returned invalid response");
      }
      
      const data = await res.json();
      
      if (data.status === "success") {
        showToast("Document uploaded successfully! Redirecting to dashboard...", "success");
        
        setFile(null);
        setForm({
          title: "", subject: "", courseName: "", courseCode: "",
          branch: "", year: "", semester: "", type: "PYQ",
        });
        
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      } else {
        showToast(data.message || "Upload failed. Please try again.", "error");
        setLoading(false);
      }
    } catch (error) {
      console.error("Upload error:", error);
      showToast(error.message || "Network error. Please check your connection.", "error");
      setLoading(false);
    }
  };

  const selectedType = DOC_TYPES.find(t => t.value === form.type);
  const isValid = file && form.title && form.courseName && form.courseCode;

  if (isChecking) return (
    <div className="min-h-screen bg-[#07070f] flex items-center justify-center text-white/30 text-sm">
      Loading…
    </div>
  );

  return (
    <div className="min-h-screen bg-[#07070f] text-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">

        {/* Header with back button */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mb-1">Upload Document</h1>
            <p className="text-white/35 text-sm">Share papers, notes, and study material with others</p>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 rounded-xl border border-white/[0.09] text-white/50 text-sm hover:text-white/80 hover:border-white/20 transition-all"
          >
            Back to Dashboard
          </button>
        </div>

        {/* Doc type selector */}
        <div className="mb-6">
          <p className={labelCls}>Document type</p>
          <div className="flex gap-2 flex-wrap">
            {DOC_TYPES.map(t => (
              <button
                key={t.value}
                onClick={() => setForm({ ...form, type: t.value })}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all ${
                  form.type === t.value
                    ? TYPE_STYLES[t.color]
                    : "border-white/10 text-white/35 bg-white/[0.03] hover:text-white/65 hover:border-white/20"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.09] bg-white/[0.04] overflow-hidden">

          {/* Card top stripe */}
          <div className="flex items-center gap-3 bg-indigo-500/[0.07] border-b border-white/[0.06] px-5 py-4">
            <div className="w-9 h-9 rounded-[9px] bg-indigo-500/[0.12] border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <IconFile />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-white">
                {form.title || <span className="text-white/30">Document title…</span>}
              </p>
              <p className="text-[11.5px] text-white/35 mt-0.5 flex items-center gap-1.5">
                <span className={`px-2 py-0 rounded-full border text-[11px] ${TYPE_STYLES[selectedType?.color || "gray"]}`}>
                  {selectedType?.label}
                </span>
                {form.branch && <span className="text-white/30">{form.branch}</span>}
                {form.year && <><span className="text-white/20">·</span><span className="text-white/30">Year {form.year}</span></>}
                {form.semester && <><span className="text-white/20">·</span><span className="text-white/30">Sem {form.semester}</span></>}
              </p>
            </div>
          </div>

          {/* Form body */}
          <div className="px-5 py-5 flex flex-col gap-4">

            {/* Title */}
            <div>
              <label className={labelCls}>Title <span className="text-red-400/70 normal-case">*</span></label>
              <input 
                name="title" 
                value={form.title} 
                onChange={handleChange}
                placeholder="e.g. GATE CS 2023 Full Paper"
                className={inputCls} 
                disabled={loading}
              />
            </div>

            {/* Subject */}
            <div>
              <label className={labelCls}>Subject</label>
              <input 
                name="subject" 
                value={form.subject} 
                onChange={handleChange}
                placeholder="e.g. Data Structures & Algorithms"
                className={inputCls}
                disabled={loading}
              />
            </div>

            {/* Course name + code */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Course name <span className="text-red-400/70 normal-case">*</span></label>
                <input 
                  name="courseName" 
                  value={form.courseName} 
                  onChange={handleChange}
                  placeholder="e.g. B.Tech CSE"
                  className={inputCls}
                  disabled={loading}
                />
              </div>
              <div>
                <label className={labelCls}>Course code <span className="text-red-400/70 normal-case">*</span></label>
                <input 
                  name="courseCode" 
                  value={form.courseCode} 
                  onChange={handleChange}
                  placeholder="e.g. CS301"
                  className={inputCls}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Branch + Year + Semester */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Branch</label>
                <select 
                  name="branch" 
                  value={form.branch} 
                  onChange={handleChange} 
                  className={selectCls}
                  disabled={loading}
                >
                  <option value="" className="bg-[#1a1a2e] text-white">Branch</option>
                  {["CSE","IT","ECE","ME","CE"].map(b => (
                    <option key={b} className="bg-[#1a1a2e] text-white">{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Year</label>
                <select 
                  name="year" 
                  value={form.year} 
                  onChange={handleChange} 
                  className={selectCls}
                  disabled={loading}
                >
                  <option value="" className="bg-[#1a1a2e] text-white">Year</option>
                  {[1,2,3,4].map(y => (
                    <option key={y} className="bg-[#1a1a2e] text-white">{y}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Semester</label>
                <select 
                  name="semester" 
                  value={form.semester} 
                  onChange={handleChange} 
                  className={selectCls}
                  disabled={loading}
                >
                  <option value="" className="bg-[#1a1a2e] text-white">Sem</option>
                  {[1,2,3,4,5,6,7,8].map(s => (
                    <option key={s} className="bg-[#1a1a2e] text-white">{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* File drop zone */}
            <div>
              <label className={labelCls}>PDF file <span className="text-red-400/70 normal-case">*</span></label>
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => !loading && document.getElementById("file-input").click()}
                className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all px-4 py-6 text-center ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                } ${
                  dragOver
                    ? "border-indigo-500/60 bg-indigo-500/[0.08]"
                    : file
                    ? "border-emerald-500/40 bg-emerald-500/[0.05]"
                    : "border-white/[0.12] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                }`}
              >
                <input
                  id="file-input"
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={e => setFile(e.target.files[0])}
                  disabled={loading}
                />
                {file ? (
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-emerald-400"><IconCheck /></span>
                    <span className="text-[13px] font-medium text-emerald-300">{file.name}</span>
                    {!loading && (
                      <button
                        onClick={e => { e.stopPropagation(); setFile(null); }}
                        className="text-white/30 hover:text-red-400 transition-colors ml-1"
                      >
                        <IconX />
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="flex justify-center mb-2 text-white/25"><IconUpload /></div>
                    <p className="text-[13px] text-white/35">Drop PDF here or <span className="text-indigo-400">browse</span></p>
                    <p className="text-[11px] text-white/20 mt-1">PDF files only</p>
                  </>
                )}
              </div>
            </div>

            {/* Submit */}
            <button
              onClick={handleUpload}
              disabled={loading || !isValid}
              className={`w-full mt-1 py-2.5 rounded-xl text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all ${
                loading
                  ? "bg-indigo-500/40 text-white/50 cursor-not-allowed"
                  : !isValid
                  ? "bg-white/[0.05] border border-white/[0.09] text-white/25 cursor-not-allowed"
                  : "bg-indigo-500/80 hover:bg-indigo-500 text-white border border-indigo-400/30 hover:scale-[1.01]"
              }`}
            >
              {loading ? (
                <>
                  <IconSpinner />
                  Uploading...
                </>
              ) : (
                <><IconUpload /> Upload Document</>
              )}
            </button>

            {/* Required hint */}
            {!isValid && !loading && (
              <p className="text-[11.5px] text-white/20 text-center -mt-2">
                Title, course name, course code and a PDF are required
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Centered Toast with animations */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      <style jsx>{`
        @keyframes toastSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes bounceIn {
          from {
            opacity: 0;
            transform: scale(0.3);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-toast-slide-up {
          animation: toastSlideUp 0.3s ease-out;
        }
        
        .animate-bounce-in {
          animation: bounceIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
      `}</style>
    </div>
  );
}