import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost/pyq-backend/";

const readBookmarksFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem("bookmarks")) || [];
  } catch {
    return [];
  }
};

const writeBookmarksToStorage = (bookmarks) => {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
};

function useToast() {
  const [toast, setToast] = useState(null);
  const show = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);
  return { toast, show };
}

const IconSearch    = () => <svg className="w-[14px] h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconPDF       = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/></svg>;
const IconEye       = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconDownload  = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconTrash     = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>;
const IconBookmark  = ({ filled }) => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>;

function PYQCard({ q, onRemove }) {
  const uploaderRankLabel = q.uploader_rank?.label ?? q.uploader_rank;

  return (
    <div className="flex flex-col rounded-2xl border border-white/[0.09] bg-white/[0.04] hover:border-indigo-500/35 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">

      {/* Top stripe */}
      <div className="flex items-start gap-3 bg-indigo-500/[0.07] border-b border-white/[0.06] px-4 py-3.5">
        <div className="w-10 h-12 rounded-[7px] bg-red-500/[0.12] border border-red-500/20 flex flex-col items-center justify-center gap-0.5 flex-shrink-0">
          <IconPDF />
          <span className="text-[8px] font-bold text-red-400 tracking-widest">PDF</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[13.5px] font-semibold text-white leading-snug truncate mb-1" title={q.title}>{q.title}</h3>
          <p className="text-[12px] text-white/40 mb-2">{q.subject}</p>
          <div className="flex gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">{q.branch}</span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/15">{q.year}</span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/15">{q.exam}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 px-4 py-3 flex-1">
        <div className="text-[11.5px] text-white/30">
          By <span className="text-white/55 font-medium">{q.uploader}</span>
          {uploaderRankLabel && (
            <>
              <span className="mx-1.5 opacity-40">·</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border border-amber-400/20 bg-amber-500/10 text-amber-300">
                {uploaderRankLabel}
              </span>
            </>
          )}
          {q.uploader_points && (
            <span className="ml-2 text-[11px] text-white/40">{q.uploader_points} pts</span>
          )}
          {q.size && <><span className="mx-1.5 opacity-40">·</span>{q.size}</>}
          {q.pages && <><span className="mx-1.5 opacity-40">·</span>{q.pages} pages</>}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 pt-2 border-t border-white/[0.06]">
          {/* View */}
          <a
            href={`${BASE_URL}${q.file_path}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border border-blue-400/25 text-blue-300 bg-blue-500/[0.08] hover:bg-blue-500/[0.14] transition-colors"
          >
            <IconEye /> View
          </a>

          {/* Download */}
          <a
            href={`${BASE_URL}${q.file_path}`}
            download
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border border-emerald-400/20 text-emerald-300 bg-emerald-500/[0.07] hover:bg-emerald-500/[0.14] transition-colors"
          >
            <IconDownload /> Download
          </a>

          <div className="flex-1" />

          {/* Bookmarked indicator */}
          <span className="flex items-center justify-center w-8 h-8 rounded-[9px] border bg-amber-500/10 border-amber-400/25 text-amber-400">
            <IconBookmark filled={true} />
          </span>

          {/* Remove */}
          <button
            onClick={onRemove}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border border-red-400/20 text-red-400 bg-red-500/[0.07] hover:bg-red-500/[0.14] transition-all"
          >
            <IconTrash /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Bookmark() {
  const navigate = useNavigate();
  const { toast, show: showToast } = useToast();

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const [bookmarks, setBookmarks] = useState(() => readBookmarksFromStorage());
  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = useCallback(() => {
    if (!user) return;
    setLoading(true);
    fetch(`${BASE_URL}get_bookmarks.php?user_id=${user.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid response");
        setBookmarks(data);
        writeBookmarksToStorage(data);
      })
      .catch(() => {
        const saved = readBookmarksFromStorage();
        setBookmarks(saved);
      })
      .finally(() => setLoading(false));
  }, [user]);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBookmarks();
    const onBookmarkUpdated = () => fetchBookmarks();
    window.addEventListener("bookmarkUpdated", onBookmarkUpdated);
    return () => window.removeEventListener("bookmarkUpdated", onBookmarkUpdated);
  }, [fetchBookmarks, navigate, user]);

  const handleRemove = async (pyq_id) => {
    setBookmarks((prev) => {
      const next = prev.filter((q) => q.id !== pyq_id);
      writeBookmarksToStorage(next);
      return next;
    });
    showToast("Bookmark removed");
    try {
      await fetch(`${BASE_URL}remove_bookmark.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, pyq_id }),
      });
    } catch {
      // backend failure is okay; local state stays synced
    }
    window.dispatchEvent(new Event("bookmarkUpdated"));
  };

  const filtered = bookmarks
    .filter((q) => {
      if (!searchTerm) return true;
      const t = searchTerm.toLowerCase();
      return [q.title, q.subject, q.branch, q.exam].some((f) => f?.toLowerCase().includes(t));
    })
    .sort((a, b) =>
      sort === "likes" ? (b.likes ?? 0) - (a.likes ?? 0) :
      sort === "downloads" ? (b.downloads ?? 0) - (a.downloads ?? 0) : b.id - a.id
    );

  return (
    <div className="min-h-screen bg-[#07070f] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight mb-1">Saved Papers</h1>
          <p className="text-white/35 text-sm">Your bookmarked previous year papers</p>
        </div>

        {/* Search + Sort */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
              <IconSearch />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search saved papers…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white placeholder:text-white/28 text-[13.5px] focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/[0.05] transition-all"
            />
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-black border border-white/[0.09] text-white/60 text-[13px] focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="likes">Most liked</option>
            <option value="downloads">Most downloaded</option>
          </select>
        </div>

        <p className="text-[12.5px] text-white/30 mb-5">
          Showing <span className="text-white/60 font-medium">{filtered.length}</span> saved papers
        </p>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-white/30 text-sm">Loading bookmarks…</div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(q => (
              <PYQCard
                key={q.id}
                q={q}
                onRemove={() => handleRemove(q.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-white/30">
            <p className="text-lg">{searchTerm ? "No results found" : "No bookmarks yet"}</p>
            <p className="text-sm mt-1 text-white/20">
              {searchTerm ? "Try a different search" : "Browse papers and save them for later"}
            </p>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1e1e2e] border border-indigo-500/35 text-indigo-300 text-[13px] font-medium px-4 py-2.5 rounded-xl shadow-xl animate-fade-up">
          {toast}
        </div>
      )}
    </div>
  );
}