import { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost/pyq-backend/";

// ── Icons ────────────────────────────────────────────────────────────
const IconUser      = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconEdit      = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const IconCheck     = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconX         = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconLogout    = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
const IconUpload    = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const IconDownload  = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconBookmark  = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>;
const IconTrash     = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>;
const IconEye       = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconPDF       = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconClock     = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconCamera    = () => <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>;
const IconStar      = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IconThumbsUp  = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>;
const IconThumbsDown = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3zM17 2h3a2 2 0 012 2v7a2 2 0 01-2 2h-3"/></svg>;

// ── Toast ─────────────────────────────────────────────────────────────
function useToast() {
  const [toast, setToast] = useState(null);
  const show = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2400);
  }, []);
  return { toast, show };
}

// ── Points / Rank (UPDATED with likes/dislikes) ───────────────────────
const RANKS = [
  { label: "Lurker",      min: 0,   color: "text-white/40",    bg: "bg-white/[0.06]",        border: "border-white/10" },
  { label: "Contributor", min: 50,  color: "text-blue-300",    bg: "bg-blue-500/10",         border: "border-blue-500/20" },
  { label: "Scholar",     min: 150, color: "text-emerald-300", bg: "bg-emerald-500/10",      border: "border-emerald-500/20" },
  { label: "Expert",      min: 350, color: "text-amber-300",   bg: "bg-amber-500/10",        border: "border-amber-500/20" },
  { label: "Legend",      min: 700, color: "text-indigo-300",  bg: "bg-indigo-500/[0.15]",   border: "border-indigo-400/30" },
];

// Updated points calculation:
// - Upload: +10 points
// - Each like received on uploaded paper: +2 points
// - Each dislike received on uploaded paper: -1 point
// - Download: +2 points
// - Bookmark: +1 point
function computePoints(uploads, downloads, bookmarks, likesReceived = [], dislikesReceived = []) {
  const uploadPoints = uploads.length * 10;
  const likePoints = (likesReceived?.length || 0) * 2;
  const dislikePoints = (dislikesReceived?.length || 0) * -1;
  const downloadPoints = downloads.length * 2;
  const bookmarkPoints = bookmarks.length * 1;
  
  return uploadPoints + likePoints + dislikePoints + downloadPoints + bookmarkPoints;
}

function getRank(points) {
  let rank = RANKS[0];
  for (const r of RANKS) { if (points >= r.min) rank = r; }
  return rank;
}

function getNextRank(points) {
  for (const r of RANKS) { if (points < r.min) return r; }
  return null;
}

// ── Activity heatmap (52 weeks × 7 days) ─────────────────────────────
function buildActivityGrid(uploads) {
  const counts = {};
  for (const u of uploads) {
    if (!u.created_at) continue;
    const d = new Date(u.created_at);
    if (isNaN(d)) continue;
    const key = d.toISOString().slice(0, 10);
    counts[key] = (counts[key] || 0) + 1;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const cells = [];

  const start = new Date(today);
  start.setDate(start.getDate() - 363);
  start.setDate(start.getDate() - start.getDay());

  const cur = new Date(start);
  while (cur <= today) {
    const key = cur.toISOString().slice(0, 10);
    cells.push({ date: key, count: counts[key] || 0 });
    cur.setDate(cur.getDate() + 1);
  }

  return cells;
}

function ActivityHeatmap({ uploads }) {
  const cells = buildActivityGrid(uploads);
  const [tooltip, setTooltip] = useState(null);

  const colorFor = (n) => {
    if (n === 0) return "bg-white/[0.04] border-white/[0.06]";
    if (n === 1) return "bg-indigo-500/20 border-indigo-500/20";
    if (n === 2) return "bg-indigo-500/40 border-indigo-500/30";
    if (n === 3) return "bg-indigo-500/60 border-indigo-500/40";
    return "bg-indigo-400/80 border-indigo-400/60";
  };

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  const monthLabels = [];
  const seen = new Set();
  weeks.forEach((week, wi) => {
    const month = week[0]?.date?.slice(0, 7);
    if (month && !seen.has(month)) {
      seen.add(month);
      const label = new Date(week[0].date + "T00:00:00").toLocaleString("default", { month: "short" });
      monthLabels.push({ wi, label });
    }
  });

  return (
    <div className="px-5 py-4 border-t border-white/[0.06]">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[12px] font-medium text-white/30 uppercase tracking-wide">Upload activity</p>
        <span className="text-[11px] text-white/20">{uploads.length} papers · last 52 weeks</span>
      </div>

      <div className="flex gap-[3px] mb-1 pl-0 overflow-hidden">
        {weeks.map((_, wi) => {
          const lbl = monthLabels.find(m => m.wi === wi);
          return (
            <div key={wi} className="w-[11px] flex-shrink-0 text-[8px] text-white/25 truncate">
              {lbl ? lbl.label : ""}
            </div>
          );
        })}
      </div>

      <div className="flex gap-[3px] relative">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((cell, di) => (
              <div
                key={di}
                onMouseEnter={() => setTooltip(cell)}
                onMouseLeave={() => setTooltip(null)}
                className={`w-[11px] h-[11px] rounded-[2px] border ${colorFor(cell.count)} cursor-default transition-opacity`}
                title={`${cell.date}: ${cell.count} upload${cell.count !== 1 ? "s" : ""}`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 mt-2.5">
        <span className="text-[10px] text-white/25">Less</span>
        {["bg-white/[0.04]", "bg-indigo-500/20", "bg-indigo-500/40", "bg-indigo-500/60", "bg-indigo-400/80"].map((c, i) => (
          <div key={i} className={`w-[10px] h-[10px] rounded-[2px] border border-white/10 ${c}`} />
        ))}
        <span className="text-[10px] text-white/25">More</span>
      </div>
    </div>
  );
}

// ── Rank badge & progress (UPDATED) ─────────────────────────────────
function RankCard({ uploads, downloads, bookmarks, likesReceived, dislikesReceived }) {
  const points  = computePoints(uploads, downloads, bookmarks, likesReceived, dislikesReceived);
  const rank    = getRank(points);
  const next    = getNextRank(points);
  const pct     = next ? Math.round(((points - rank.min) / (next.min - rank.min)) * 100) : 100;

  return (
    <div className="px-5 py-4 border-t border-white/[0.06] bg-white/[0.02]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold border ${rank.color} ${rank.bg} ${rank.border}`}>
            <IconStar /> {rank.label}
          </span>
          <span className="text-[13px] font-bold text-white">{points} pts</span>
        </div>
        {next && (
          <span className="text-[11px] text-white/30">{next.min - points} pts to {next.label}</span>
        )}
        {!next && (
          <span className="text-[11px] text-indigo-300/60">Max rank reached ✦</span>
        )}
      </div>

      {next && (
        <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full bg-indigo-500/70 transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      )}

      {/* Updated points breakdown with likes/dislikes */}
      <div className="flex gap-4 mt-3 flex-wrap">
        {[
          { label: "Uploads",   val: uploads.length,   pts: uploads.length * 10,   col: "text-indigo-300", icon: <IconUpload className="w-3 h-3" /> },
          { label: "Likes",     val: likesReceived?.length || 0, pts: (likesReceived?.length || 0) * 2,  col: "text-green-300", icon: <IconThumbsUp className="w-3 h-3" /> },
          { label: "Dislikes",  val: dislikesReceived?.length || 0, pts: (dislikesReceived?.length || 0) * -1,  col: "text-red-300", icon: <IconThumbsDown className="w-3 h-3" /> },
          { label: "Downloads", val: downloads.length, pts: downloads.length * 2,  col: "text-emerald-300", icon: <IconDownload className="w-3 h-3" /> },
          { label: "Bookmarks", val: bookmarks.length, pts: bookmarks.length * 1,  col: "text-amber-300", icon: <IconBookmark className="w-3 h-3" /> },
        ].map(s => (
          <div key={s.label} className="flex flex-col gap-0.5">
            <span className={`text-[11px] font-semibold ${s.col} flex items-center gap-1`}>
              {s.icon} {s.pts >= 0 ? `+${s.pts}` : s.pts}
            </span>
            <span className="text-[10px] text-white/25">{s.label} ×{s.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────
const inputCls  = "w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white placeholder:text-white/28 text-[13.5px] focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/[0.05] transition-all";
const selectCls = inputCls + " appearance-none cursor-pointer";
const labelCls  = "block text-[12px] font-medium text-white/40 mb-1.5 tracking-wide uppercase";

const TYPE_BADGE = {
  PYQ:       "bg-indigo-500/15 text-indigo-300 border-indigo-500/20",
  Notes:     "bg-emerald-500/10 text-emerald-300 border-emerald-500/15",
  Syllabus:  "bg-amber-500/10 text-amber-300 border-amber-500/15",
  Assignment:"bg-blue-500/10 text-blue-300 border-blue-500/15",
  Lab:       "bg-pink-500/10 text-pink-300 border-pink-500/15",
  Other:     "bg-white/[0.06] text-white/45 border-white/10",
};

function Badge({ label }) {
  const cls = TYPE_BADGE[label] || TYPE_BADGE.Other;
  return (
    <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium border ${cls}`}>{label}</span>
  );
}

function EmptyState({ icon, title, sub }) {
  return (
    <div className="text-center py-12 text-white/25">
      <div className="flex justify-center mb-3 opacity-30">{icon}</div>
      <p className="text-[13.5px] font-medium text-white/30">{title}</p>
      <p className="text-[12px] mt-1 text-white/20">{sub}</p>
    </div>
  );
}

// ── Tab button ────────────────────────────────────────────────────────
function Tab({ active, onClick, icon, label, count }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-medium border transition-all ${
        active
          ? "border-indigo-500/40 text-indigo-300 bg-indigo-500/[0.10]"
          : "border-white/[0.08] text-white/40 bg-white/[0.03] hover:text-white/70 hover:border-white/15"
      }`}
    >
      {icon}
      {label}
      {count !== undefined && (
        <span className={`px-1.5 py-0 rounded-full text-[11px] font-semibold ${
          active ? "bg-indigo-500/25 text-indigo-300" : "bg-white/[0.08] text-white/30"
        }`}>{count}</span>
      )}
    </button>
  );
}

// ── Mini doc row (UPDATED with like/dislike buttons) ─────────────────
function DocRow({ item, onDelete, showDelete = true, onLike, onDislike, userLikes = [], userDislikes = [] }) {
  const [confirming, setConfirming] = useState(false);
  const hasLiked = userLikes.includes(item.id);
  const hasDisliked = userDislikes.includes(item.id);

  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.10] transition-all">
      <div className="w-8 h-9 rounded-[6px] bg-red-500/[0.10] border border-red-500/15 flex flex-col items-center justify-center gap-0.5 flex-shrink-0">
        <IconPDF />
        <span className="text-[7px] font-bold text-red-400 tracking-widest">PDF</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-white truncate">{item.title}</p>
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          <Badge label={item.type || item.exam || "PYQ"} />
          {item.subject && <span className="text-[11px] text-white/30">{item.subject}</span>}
          {item.branch && <><span className="text-white/15 text-[10px]">·</span><span className="text-[11px] text-white/30">{item.branch}</span></>}
          {item.created_at && (
            <><span className="text-white/15 text-[10px]">·</span>
            <span className="text-[11px] text-white/25 flex items-center gap-1"><IconClock />{item.created_at}</span></>
          )}
          {/* Show likes/dislikes count if available */}
          {item.likes_count !== undefined && (
            <><span className="text-white/15 text-[10px]">·</span>
            <span className="text-[11px] text-green-300/50 flex items-center gap-1"><IconThumbsUp className="w-3 h-3" /> {item.likes_count || 0}</span></>
          )}
          {item.dislikes_count !== undefined && (
            <span className="text-[11px] text-red-300/50 flex items-center gap-1"><IconThumbsDown className="w-3 h-3" /> {item.dislikes_count || 0}</span>
          )}
        </div>
      </div>
      
      {/* Like/Dislike buttons for other users' papers */}
      {onLike && onDislike && !showDelete && (
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onLike(item.id)}
            className={`flex items-center gap-1 px-2 py-1.5 rounded-[9px] text-[11px] transition-colors ${
              hasLiked 
                ? "bg-green-500/20 text-green-300 border border-green-400/30" 
                : "border border-white/[0.08] text-white/40 bg-white/[0.03] hover:text-green-300 hover:border-green-400/20"
            }`}
          >
            <IconThumbsUp /> Like
          </button>
          <button
            onClick={() => onDislike(item.id)}
            className={`flex items-center gap-1 px-2 py-1.5 rounded-[9px] text-[11px] transition-colors ${
              hasDisliked 
                ? "bg-red-500/20 text-red-300 border border-red-400/30" 
                : "border border-white/[0.08] text-white/40 bg-white/[0.03] hover:text-red-300 hover:border-red-400/20"
            }`}
          >
            <IconThumbsDown /> Dislike
          </button>
        </div>
      )}

      <div className="flex items-center gap-1.5 flex-shrink-0">
        {item.file_path && (
          <a
            href={`${BASE_URL}${item.file_path}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] border border-blue-400/20 text-blue-300 bg-blue-500/[0.07] hover:bg-blue-500/[0.14] transition-colors"
          >
            <IconEye /> View
          </a>
        )}
        {showDelete && (
          confirming ? (
            <div className="flex items-center gap-1">
              <button
                onClick={() => { onDelete(item.id); setConfirming(false); }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] border border-red-400/30 text-red-400 bg-red-500/[0.10] hover:bg-red-500/[0.18] transition-colors"
              >
                <IconCheck /> Yes
              </button>
              <button
                onClick={() => setConfirming(false)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] border border-white/10 text-white/40 bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
              >
                <IconX /> No
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirming(true)}
              className="flex items-center justify-center w-8 h-8 rounded-[9px] border border-white/[0.08] text-white/30 bg-white/[0.03] hover:text-red-400 hover:border-red-400/25 hover:bg-red-500/[0.07] transition-all"
            >
              <IconTrash />
            </button>
          )
        )}
      </div>
    </div>
  );
}

// ── Avatar with upload ────────────────────────────────────────────────
function Avatar({ user, initials, onAvatarChange }) {
  const fileRef = useRef(null);
  const [hover, setHover] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { alert("Max 2 MB"); return; }
    const reader = new FileReader();
    reader.onload = (ev) => onAvatarChange(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="relative w-14 h-14 flex-shrink-0 cursor-pointer select-none"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => fileRef.current?.click()}
    >
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt="avatar"
          className="w-14 h-14 rounded-full object-cover border-2 border-indigo-400/30"
        />
      ) : (
        <div className="w-14 h-14 rounded-full bg-indigo-500/25 border-2 border-indigo-400/30 flex items-center justify-center text-lg font-bold text-indigo-300">
          {initials}
        </div>
      )}
      {hover && (
        <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center">
          <IconCamera />
        </div>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────
export default function Profile() {
  const navigate = useNavigate();
  const { toast, show: showToast } = useToast();

  const [user, setUser]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving]     = useState(false);
  const [activeTab, setActiveTab] = useState("uploads");

  const [uploads, setUploads]     = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  
  // NEW: Track likes/dislikes received on user's uploads
  const [likesReceived, setLikesReceived] = useState([]);
  const [dislikesReceived, setDislikesReceived] = useState([]);
  
  // Track user's own likes/dislikes on others' papers (for UI state)
  const [userLikes, setUserLikes] = useState([]);
  const [userDislikes, setUserDislikes] = useState([]);

  const [form, setForm] = useState({ name: "", branch: "", year: "" });

  // ── Load ─────────────────────────────────────────────────────────
  useEffect(() => {
    const localUser = (() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } })();
    if (!localUser) { navigate("/login"); return; }
    if (localUser.role === "admin") { navigate("/admin-profile"); return; }

    Promise.all([
      fetch(`${BASE_URL}get_user.php?id=${localUser.id}`).then(r => r.json()),
      fetch(`${BASE_URL}get_user_uploads.php?user_id=${localUser.id}`).then(r => r.json()).catch(() => []),
      fetch(`${BASE_URL}get_download_history.php?user_id=${localUser.id}`).then(r => r.json()).catch(() => []),
      fetch(`${BASE_URL}get_bookmarks.php?user_id=${localUser.id}`).then(r => r.json()).catch(() => []),
      fetch(`${BASE_URL}get_reactions_received.php?user_id=${localUser.id}`).then(r => r.json()).catch(() => ({ likes: [], dislikes: [] })),
      fetch(`${BASE_URL}get_user_reactions.php?user_id=${localUser.id}`).then(r => r.json()).catch(() => ({ likes: [], dislikes: [] })),
    ]).then(([userData, uploadsData, downloadsData, bookmarksData, reactionsReceived, userReactions]) => {
      setUser(userData);
      setForm({ name: userData.name || "", branch: userData.branch || "", year: userData.year || "" });
      setUploads(Array.isArray(uploadsData) ? uploadsData : []);
      setDownloads(Array.isArray(downloadsData) ? downloadsData : []);
      setBookmarks(Array.isArray(bookmarksData) ? bookmarksData : []);
      setLikesReceived(reactionsReceived.likes || []);
      setDislikesReceived(reactionsReceived.dislikes || []);
      setUserLikes(userReactions.likes || []);
      setUserDislikes(userReactions.dislikes || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [navigate]);

  // ── Avatar change ─────────────────────────────────────────────────
  const handleAvatarChange = async (dataUrl) => {
    const updated = { ...user, avatar: dataUrl };
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
    showToast("Profile picture updated");

    try {
      await fetch(`${BASE_URL}update_user.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user.id, avatar: dataUrl }),
      });
    } catch { /* silent */ }
  };

  // ── Save profile ──────────────────────────────────────────────────
  const handleSave = async () => {
    setSaving(true);
    try {
      const res  = await fetch(`${BASE_URL}update_user.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user.id, ...form }),
      });
      const data = await res.json();
      if (data.status === "updated") {
        const updated = { ...user, ...form };
        setUser(updated);
        localStorage.setItem("user", JSON.stringify(updated));
        setEditMode(false);
        showToast("Profile updated");
      }
    } catch { showToast("Failed to save", "error"); }
    setSaving(false);
  };

  // ── Delete upload ─────────────────────────────────────────────────
  const handleDeleteUpload = async (pyq_id) => {
    setUploads(prev => prev.filter(u => u.id !== pyq_id));
    showToast("Upload deleted");
    try {
      await fetch(`${BASE_URL}delete_upload.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, pyq_id }),
      });
    } catch (error) {
      console.warn("Failed to delete upload", error);
    }
  };

  // ── Remove bookmark ───────────────────────────────────────────────
  const handleRemoveBookmark = async (pyq_id) => {
    setBookmarks(prev => prev.filter(b => b.id !== pyq_id));
    showToast("Bookmark removed");
    try {
      await fetch(`${BASE_URL}remove_bookmark.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, pyq_id }),
      });
    } catch (error) {
      console.warn("Failed to remove bookmark", error);
    }
  };

  // ── NEW: Handle like on a paper ───────────────────────────────────
  const handleLike = async (pyq_id) => {
    if (userLikes.includes(pyq_id)) {
      // Remove like
      setUserLikes(prev => prev.filter(id => id !== pyq_id));
      showToast("Like removed");
      try {
        await fetch(`${BASE_URL}remove_reaction.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: user.id, pyq_id, type: "like" }),
        });
      } catch (error) {
        console.warn("Failed to remove like", error);
      }
    } else {
      // Add like, remove dislike if exists
      setUserLikes(prev => [...prev, pyq_id]);
      if (userDislikes.includes(pyq_id)) {
        setUserDislikes(prev => prev.filter(id => id !== pyq_id));
      }
      showToast("Liked! +2 points to uploader");
      try {
        await fetch(`${BASE_URL}add_reaction.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: user.id, pyq_id, type: "like" }),
        });
      } catch (error) {
        console.warn("Failed to add like", error);
      }
    }
  };

  // ── NEW: Handle dislike on a paper ─────────────────────────────────
  const handleDislike = async (pyq_id) => {
    if (userDislikes.includes(pyq_id)) {
      // Remove dislike
      setUserDislikes(prev => prev.filter(id => id !== pyq_id));
      showToast("Dislike removed");
      try {
        await fetch(`${BASE_URL}remove_reaction.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: user.id, pyq_id, type: "dislike" }),
        });
      } catch (error) {
        console.warn("Failed to remove dislike", error);
      }
    } else {
      // Add dislike, remove like if exists
      setUserDislikes(prev => [...prev, pyq_id]);
      if (userLikes.includes(pyq_id)) {
        setUserLikes(prev => prev.filter(id => id !== pyq_id));
      }
      showToast("Disliked! -1 point from uploader", "error");
      try {
        await fetch(`${BASE_URL}add_reaction.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: user.id, pyq_id, type: "dislike" }),
        });
      } catch (error) {
        console.warn("Failed to add dislike", error);
      }
    }
  };

  // ── Logout ────────────────────────────────────────────────────────
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // ── Avatar initials ───────────────────────────────────────────────
  const initials = user?.name?.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase() || "?";

  // Calculate points with likes/dislikes
  const totalPoints = computePoints(uploads, downloads, bookmarks, likesReceived, dislikesReceived);

  if (loading) return (
    <div className="min-h-screen bg-[#07070f] flex items-center justify-center text-white/30 text-sm">
      Loading…
    </div>
  );

  return (
    <div className="min-h-screen bg-[#07070f] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

        {/* ── Profile card ──────────────────────────────────────── */}
        <div className="rounded-2xl border border-white/[0.09] bg-white/[0.04] overflow-hidden mb-6">

          {/* Top stripe */}
          <div className="flex items-start gap-4 bg-indigo-500/[0.07] border-b border-white/[0.06] px-5 py-5">
            <Avatar user={user} initials={initials} onAvatarChange={handleAvatarChange} />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-[17px] font-bold text-white">{user?.name}</h2>
                {user?.branch && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">{user.branch}</span>
                )}
                {user?.year && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/15">Year {user.year}</span>
                )}
                <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${getRank(totalPoints).color} ${getRank(totalPoints).bg} ${getRank(totalPoints).border}`}>
                  <IconStar /> {getRank(totalPoints).label}
                </span>
              </div>
              <p className="text-[13px] text-white/40 mt-1">{user?.email}</p>
              <div className="flex gap-4 mt-2.5">
                <span className="text-[12px] text-white/30"><span className="text-white/60 font-semibold">{uploads.length}</span> uploads</span>
                <span className="text-[12px] text-white/30"><span className="text-white/60 font-semibold">{bookmarks.length}</span> saved</span>
                <span className="text-[12px] text-white/30"><span className="text-white/60 font-semibold">{downloads.length}</span> downloads</span>
                <span className="text-[12px] text-white/30"><span className="text-green-300/60 font-semibold">{likesReceived.length}</span> likes recv</span>
                <span className="text-[12px] text-white/30"><span className="text-red-300/60 font-semibold">{dislikesReceived.length}</span> dislikes recv</span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {!editMode ? (
                <button
                  onClick={() => setEditMode(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[12px] font-medium border border-white/[0.09] text-white/50 bg-white/[0.04] hover:text-white/80 hover:border-white/20 transition-all"
                >
                  <IconEdit /> Edit
                </button>
              ) : (
                <>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[12px] font-medium border border-emerald-400/25 text-emerald-300 bg-emerald-500/[0.08] hover:bg-emerald-500/[0.14] transition-all"
                  >
                    <IconCheck /> {saving ? "Saving…" : "Save"}
                  </button>
                  <button
                    onClick={() => { setEditMode(false); setForm({ name: user.name || "", branch: user.branch || "", year: user.year || "" }); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[12px] font-medium border border-white/[0.09] text-white/40 bg-white/[0.04] hover:bg-white/[0.08] transition-all"
                  >
                    <IconX /> Cancel
                  </button>
                </>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[12px] font-medium border border-red-400/20 text-red-400 bg-red-500/[0.06] hover:bg-red-500/[0.12] transition-all"
              >
                <IconLogout /> Logout
              </button>
            </div>
          </div>

          {/* Edit form */}
          {editMode && (
            <div className="px-5 py-4 border-b border-white/[0.06] bg-white/[0.02]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className={labelCls}>Display name</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Branch</label>
                  <select value={form.branch} onChange={e => setForm({ ...form, branch: e.target.value })} className={selectCls}>
                    <option value="">Select branch</option>
                    {["CSE","IT","ECE","ME","CE"].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Year</label>
                  <select value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} className={selectCls}>
                    <option value="">Select year</option>
                    {[1,2,3,4].map(y => <option key={y} value={y}>Year {y}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Stats bar */}
          <div className="grid grid-cols-5 divide-x divide-white/[0.06]">
            {[
              { label: "Papers uploaded", value: uploads.length, color: "text-indigo-300" },
              { label: "Downloads", value: downloads.length, color: "text-emerald-300" },
              { label: "Bookmarks", value: bookmarks.length, color: "text-amber-300" },
              { label: "Likes received", value: likesReceived.length, color: "text-green-300" },
              { label: "Dislikes received", value: dislikesReceived.length, color: "text-red-300" },
            ].map(s => (
              <div key={s.label} className="flex flex-col items-center py-3.5 gap-0.5">
                <span className={`text-[20px] font-bold ${s.color}`}>{s.value}</span>
                <span className="text-[11.5px] text-white/30">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Rank & points card with updated breakdown */}
          <RankCard 
            uploads={uploads} 
            downloads={downloads} 
            bookmarks={bookmarks}
            likesReceived={likesReceived}
            dislikesReceived={dislikesReceived}
          />

          {/* Activity heatmap */}
          <ActivityHeatmap uploads={uploads} />
        </div>

        {/* ── Tabs ──────────────────────────────────────────────── */}
        <div className="flex gap-2 flex-wrap mb-5">
          <Tab active={activeTab === "uploads"}   onClick={() => setActiveTab("uploads")}   icon={<IconUpload />}   label="Upload history"   count={uploads.length} />
          <Tab active={activeTab === "downloads"} onClick={() => setActiveTab("downloads")} icon={<IconDownload />} label="Download history" count={downloads.length} />
        </div>

        {/* ── Tab content ───────────────────────────────────────── */}
        <div className="rounded-2xl border border-white/[0.09] bg-white/[0.04] overflow-hidden">

          <div className="flex items-center justify-between bg-indigo-500/[0.07] border-b border-white/[0.06] px-5 py-3.5">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-white/70">
              {activeTab === "uploads"   && <><IconUpload />   Upload history</>}
              {activeTab === "downloads" && <><IconDownload /> Download history</>}
              {activeTab === "bookmarks" && <><IconBookmark /> Saved papers</>}
            </div>
            <span className="text-[12px] text-white/30">
              {activeTab === "uploads"   && `${uploads.length} items`}
              {activeTab === "downloads" && `${downloads.length} items`}
              {activeTab === "bookmarks" && `${bookmarks.length} items`}
            </span>
          </div>

          <div className="p-4 flex flex-col gap-2">
            {activeTab === "uploads" && (
              uploads.length > 0
                ? uploads.map(item => (
                    <DocRow key={item.id} item={item} onDelete={handleDeleteUpload} showDelete={true} />
                  ))
                : <EmptyState icon={<IconUpload />} title="No uploads yet" sub="Papers you upload will appear here" />
            )}

            {activeTab === "downloads" && (
              downloads.length > 0
                ? downloads.map(item => (
                    <DocRow 
                      key={item.id} 
                      item={item} 
                      showDelete={false}
                      onLike={handleLike}
                      onDislike={handleDislike}
                      userLikes={userLikes}
                      userDislikes={userDislikes}
                    />
                  ))
                : <EmptyState icon={<IconDownload />} title="No downloads yet" sub="Papers you download will appear here" />
            )}

            {activeTab === "bookmarks" && (
              bookmarks.length > 0
                ? bookmarks.map(item => (
                    <DocRow 
                      key={item.id} 
                      item={item} 
                      onDelete={handleRemoveBookmark} 
                      showDelete={true}
                      onLike={handleLike}
                      onDislike={handleDislike}
                      userLikes={userLikes}
                      userDislikes={userDislikes}
                    />
                  ))
                : <EmptyState icon={<IconBookmark />} title="No saved papers" sub="Bookmark papers from Browse to save them here" />
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 border text-[13px] font-medium px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 ${
          toast.type === "error"
            ? "bg-[#1e1e2e] border-red-500/30 text-red-300"
            : "bg-[#1e1e2e] border-indigo-500/35 text-indigo-300"
        }`}>
          {toast.type === "error" ? <IconX /> : <IconCheck />} {toast.msg}
        </div>
      )}
    </div>
  );
}