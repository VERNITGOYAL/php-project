import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost/pyq-backend/";

const readLocalBookmarks = () => {
  try {
    return JSON.parse(localStorage.getItem("bookmarks")) || [];
  } catch {
    return [];
  }
};

const saveLocalBookmarks = (bookmarks) => {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
};

const saveRecentSearches = (searchTerm) => {
  const term = searchTerm.trim();
  if (!term) return;
  try {
    const current = JSON.parse(localStorage.getItem("recentSearches")) || [];
    const normalized = current.filter((item) => item.toLowerCase() !== term.toLowerCase());
    localStorage.setItem("recentSearches", JSON.stringify([term, ...normalized].slice(0, 6)));
  } catch {
    localStorage.setItem("recentSearches", JSON.stringify([term]));
  }
};

const FILTERS = ["All", "CSE", "IT", "ECE", "EEE", "ME", "CE", "CHE", "Biotech"];

// ── Toast hook ───────────────────────────────────────────────────────
function useToast() {
  const [toast, setToast] = useState(null);
  const show = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);
  return { toast, show };
}

// ── Icons ────────────────────────────────────────────────────────────
const IconSearch    = () => <svg className="w-[14px] h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconPDF       = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconEye       = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconDownload  = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconBookmark  = ({ filled }) => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>;
const IconThumbUp   = ({ filled }) => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>;
const IconThumbDown = ({ filled }) => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17"/></svg>;
const IconSpinner   = () => <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth="2"/><path d="M12 2a10 10 0 0 1 10 10" strokeWidth="2"/></svg>;

// ── Card Component with memo to prevent unnecessary re-renders ───────
const PYQCard = React.memo(({ q, onLike, onDislike, onBookmark, onDownload }) => {
  const uploaderRankLabel = q.uploader_rank?.label ?? q.uploader_rank;

  return (
    <div className="flex flex-col rounded-2xl border border-white/[0.09] bg-white/[0.04] hover:border-indigo-500/35 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      <div className="flex items-start gap-3 bg-indigo-500/[0.07] border-b border-white/[0.06] px-4 py-3.5">
        <div className="w-10 h-12 rounded-[7px] bg-red-500/[0.12] border border-red-500/20 flex flex-col items-center justify-center gap-0.5 flex-shrink-0">
          <IconPDF />
          <span className="text-[8px] font-bold text-red-400 tracking-widest">PDF</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[13.5px] font-semibold text-white leading-snug truncate mb-1" title={q.title}>{q.title}</h3>
          <p className="text-[12px] text-white/40 mb-2">{q.subject || "General"}</p>
          <div className="flex gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">{q.branch}</span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/15">{q.year}</span>
            {q.exam && <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/15">{q.exam}</span>}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-4 py-3 flex-1">
        <div className="text-[11.5px] text-white/30">
          By <span className="text-white/55 font-medium">{q.uploader || "Unknown"}</span>
          {uploaderRankLabel && (
            <>
              <span className="mx-1.5 opacity-40">·</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border border-amber-400/20 bg-amber-500/10 text-amber-300">
                {uploaderRankLabel}
              </span>
            </>
          )}
          {q.size && <><span className="mx-1.5 opacity-40">·</span>{q.size}</>}
          {q.pages && <><span className="mx-1.5 opacity-40">·</span>{q.pages} pages</>}
        </div>

        <div className="flex items-center gap-1.5 pt-2 border-t border-white/[0.06]">
          <a
            href={`${BASE_URL}${q.file_path}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border border-blue-400/25 text-blue-300 bg-blue-500/[0.08] hover:bg-blue-500/[0.14] transition-colors"
          >
            <IconEye /> View
          </a>

          <a
            href={`${BASE_URL}${q.file_path}`}
            download
            onClick={onDownload}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border border-emerald-400/20 text-emerald-300 bg-emerald-500/[0.07] hover:bg-emerald-500/[0.14] transition-colors"
          >
            <IconDownload /> {q.downloads || 0}
          </a>

          <div className="flex-1" />

          <button
            onClick={onLike}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border transition-all ${
              q.liked
                ? "bg-red-500/10 border-red-400/30 text-red-400"
                : "bg-white/[0.04] border-white/[0.09] text-white/45 hover:text-white/80 hover:bg-white/[0.08]"
            }`}
          >
            <IconThumbUp filled={q.liked} /> {q.likes || 0}
          </button>

          <button
            onClick={onDislike}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border transition-all ${
              q.disliked
                ? "bg-indigo-500/10 border-indigo-400/30 text-indigo-400"
                : "bg-white/[0.04] border-white/[0.09] text-white/45 hover:text-white/80 hover:bg-white/[0.08]"
            }`}
          >
            <IconThumbDown filled={q.disliked} /> {q.dislikes || 0}
          </button>

          <button
            onClick={onBookmark}
            className={`flex items-center justify-center w-8 h-8 rounded-[9px] border transition-all ${
              q.bookmarked
                ? "bg-amber-500/10 border-amber-400/25 text-amber-400"
                : "bg-white/[0.04] border-white/[0.09] text-white/40 hover:text-white/80 hover:bg-white/[0.08]"
            }`}
          >
            <IconBookmark filled={q.bookmarked} />
          </button>
        </div>
      </div>
    </div>
  );
});

// ── Main ─────────────────────────────────────────────────────────────
export default function Browse() {
  const navigate = useNavigate();
  const { toast, show: showToast } = useToast();
  const user = useRef(() => { 
    try { return JSON.parse(localStorage.getItem("user")); } 
    catch { return null; } 
  }).current || (() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } })();
  
  const [bookmarkIds, setBookmarkIds] = useState(() => readLocalBookmarks().map((b) => b.id));
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isInitialMount = useRef(true);
  const bookmarkUpdateInProgress = useRef(false);

  // Fetch all PYQs from backend on mount
  useEffect(() => {
    const fetchAllPYQs = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const url = user ? `${BASE_URL}get_pyqs.php?user_id=${user.id}` : `${BASE_URL}get_pyqs.php`;
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const text = await response.text();
        
        if (!text || text.trim() === "") {
          throw new Error("Server returned empty response");
        }
        
        let data;
        try {
          data = JSON.parse(text);
        } catch (parseError) {
          console.error("JSON Parse Error:", text.substring(0, 200));
          throw new Error("Invalid JSON response from server");
        }
        
        if (!Array.isArray(data)) {
          throw new Error("Server did not return an array of papers");
        }
        
        // Hydrate data with UI state
        const hydratedData = data.map(d => ({
          ...d,
          liked: false,
          disliked: false,
          bookmarked: bookmarkIds.includes(d.id),
          likes: d.likes ?? 0,
          dislikes: d.dislikes ?? 0,
          downloads: d.downloads ?? 0,
          year: d.year || (d.year_num ? `${d.year_num}${d.year_num === 1 ? 'st' : d.year_num === 2 ? 'nd' : d.year_num === 3 ? 'rd' : 'th'} Year` : "1st Year"),
        }));
        
        setItems(hydratedData);
        
      } catch (err) {
        console.error("Failed to fetch PYQs:", err);
        setError(err.message || "Failed to load papers. Please check if the backend server is running.");
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAllPYQs();
  }, []); // Remove bookmarkIds dependency to prevent re-fetching

  // Update bookmark status when bookmarkIds change (without re-fetching)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    if (bookmarkUpdateInProgress.current) return;
    
    bookmarkUpdateInProgress.current = true;
    setItems((prev) => prev.map((q) => ({ ...q, bookmarked: bookmarkIds.includes(q.id) })));
    setTimeout(() => {
      bookmarkUpdateInProgress.current = false;
    }, 100);
  }, [bookmarkIds]);

  // Filter and sort items with useMemo to prevent unnecessary recalculations
  const filtered = React.useMemo(() => {
    let result = [...items];
    
    // Apply branch filter
    if (activeFilter !== "All") {
      result = result.filter((q) => q.branch === activeFilter);
    }
    
    // Apply search filter
    if (searchTerm && searchTerm.trim()) {
      const t = searchTerm.toLowerCase().trim();
      result = result.filter(q => 
        q.title?.toLowerCase().includes(t) ||
        q.subject?.toLowerCase().includes(t) ||
        q.branch?.toLowerCase().includes(t) ||
        q.exam?.toLowerCase().includes(t) ||
        q.uploader?.toLowerCase().includes(t)
      );
    }
    
    // Apply sorting
    if (sort === "likes") {
      result.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (sort === "downloads") {
      result.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
    } else {
      result.sort((a, b) => (b.id || 0) - (a.id || 0));
    }
    
    return result;
  }, [items, searchTerm, activeFilter, sort]);

  const update = (id, fn) => {
    setItems((prev) => prev.map((q) => (q.id === id ? fn(q) : q)));
  };

  const handleLike = async (id) => {
    const q = items.find(i => i.id === id);
    update(id, q => {
      if (q.liked) {
        return { ...q, liked: false, likes: (q.likes || 0) - 1 };
      }
      return { 
        ...q, 
        liked: true, 
        likes: (q.likes || 0) + 1, 
        disliked: false, 
        dislikes: q.disliked ? (q.dislikes || 0) - 1 : (q.dislikes || 0) 
      };
    });
    
    // Sync with backend (don't wait for response)
    if (user) {
      fetch(`${BASE_URL}add_reaction.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, pyq_id: id, type: q?.liked ? "unlike" : "like" })
      }).catch(error => console.error("Failed to sync like:", error));
    }
  };

  const handleDislike = async (id) => {
    const q = items.find(i => i.id === id);
    update(id, q => {
      if (q.disliked) {
        return { ...q, disliked: false, dislikes: (q.dislikes || 0) - 1 };
      }
      return { 
        ...q, 
        disliked: true, 
        dislikes: (q.dislikes || 0) + 1, 
        liked: false, 
        likes: q.liked ? (q.likes || 0) - 1 : (q.likes || 0) 
      };
    });
    
    // Sync with backend (don't wait for response)
    if (user) {
      fetch(`${BASE_URL}add_reaction.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, pyq_id: id, type: q?.disliked ? "undislike" : "dislike" })
      }).catch(error => console.error("Failed to sync dislike:", error));
    }
  };

  const handleBookmark = async (id) => {
    if (!user) { 
      navigate("/login"); 
      return; 
    }

    const current = items.find((q) => q.id === id);
    const currentlyBookmarked = bookmarkIds.includes(id);
    const nextBookmarked = !currentlyBookmarked;

    // Update UI immediately
    update(id, (q) => ({ ...q, bookmarked: nextBookmarked }));

    // Update bookmark IDs
    const stored = readLocalBookmarks();
    const nextBookmarks = nextBookmarked
      ? [{ ...current, bookmarked: true }, ...stored.filter((b) => b.id !== id)]
      : stored.filter((b) => b.id !== id);

    saveLocalBookmarks(nextBookmarks);
    setBookmarkIds(nextBookmarks.map((b) => b.id));
    window.dispatchEvent(new Event("bookmarkUpdated"));
    showToast(nextBookmarked ? "Bookmarked! ⭐" : "Bookmark removed");

    // Sync with backend (don't wait for response)
    fetch(`${BASE_URL}add_bookmark.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: user.id, pyq_id: id }),
    }).catch(error => console.warn("Bookmark API failed", error));
  };

  const handleDownload = async (id) => {
    update(id, (q) => ({ ...q, downloads: (q.downloads || 0) + 1 }));
    
    // Record download in backend (don't wait for response)
    if (user) {
      fetch(`${BASE_URL}record_download.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, pyq_id: id })
      }).catch(error => console.error("Failed to record download:", error));
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim() && value.trim().length > 2) {
      saveRecentSearches(value);
    }
  };

  const clearFilters = () => {
    setFilter("All");
    setSearchTerm("");
    setSort("newest");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07070f] flex flex-col items-center justify-center text-white/30">
        <IconSpinner />
        <p className="mt-4 text-sm">Loading papers from database...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#07070f] flex flex-col items-center justify-center text-white/30 px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-white mb-2">Unable to Load Papers</h2>
          <p className="text-sm text-white/40 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 rounded-lg bg-indigo-500/15 text-indigo-300 text-sm hover:bg-indigo-500/25 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07070f] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mb-1">📚 Browse Papers</h1>
            <p className="text-white/35 text-sm">Discover and access previous year papers</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/upload")}
              className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm hover:bg-emerald-500/25 transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
              Upload
            </button>
            <button
              onClick={() => navigate("/profile")}
              className="px-4 py-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-sm hover:bg-indigo-500/25 transition-all"
            >
              My Profile
            </button>
          </div>
        </div>

        {/* Search + Sort */}
        <div className="flex gap-3 mb-4">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
              <IconSearch />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search by title, subject, exam, branch, or uploader..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white placeholder:text-white/28 text-[13.5px] focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/[0.05] transition-all"
            />
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white/60 text-[13px] focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="likes">Most liked</option>
            <option value="downloads">Most downloaded</option>
          </select>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 flex-wrap mb-4">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all ${
                activeFilter === f
                  ? "border-indigo-500/60 text-indigo-300 bg-indigo-500/12"
                  : "border-white/10 text-white/40 bg-white/[0.04] hover:text-white/75 hover:border-white/20"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Clear filters button */}
        {(activeFilter !== "All" || searchTerm || sort !== "newest") && (
          <div className="flex justify-end mb-4">
            <button onClick={clearFilters} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              Clear all filters
            </button>
          </div>
        )}

        <p className="text-[12.5px] text-white/30 mb-5">
          Showing <span className="text-white/60 font-medium">{filtered.length}</span> of <span className="text-white/60 font-medium">{items.length}</span> papers
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(q => (
              <PYQCard
                key={q.id}
                q={q}
                onLike={() => handleLike(q.id)}
                onDislike={() => handleDislike(q.id)}
                onBookmark={() => handleBookmark(q.id)}
                onDownload={() => handleDownload(q.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-white/30">
            <p className="text-lg">No papers found</p>
            <p className="text-sm mt-1 text-white/20">Try adjusting your search or filters</p>
            <button onClick={clearFilters} className="mt-4 px-4 py-2 rounded-lg bg-indigo-500/15 text-indigo-300 text-sm hover:bg-indigo-500/25 transition-colors">
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1e1e2e] border border-indigo-500/35 text-indigo-300 text-[13px] font-medium px-4 py-2.5 rounded-xl shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

// Add React import for memo
import React from 'react';