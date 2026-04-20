import { useEffect, useState, useMemo } from "react";

// ── Icons ────────────────────────────────────────────────────────────
const IconSearch    = () => <svg className="w-[14px] h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconPDF       = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/></svg>;
const IconEye       = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconDownload  = () => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconBookmark  = ({ filled }) => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>;
const IconThumbUp   = ({ filled }) => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>;
const IconThumbDown = ({ filled }) => <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17"/></svg>;

const FILTERS = ["All", "GATE", "UPSC", "JEE", "CSE", "ECE", "Mech"];
const BASE_URL = "http://localhost/pyq-backend";


// ── Card ─────────────────────────────────────────────────────────────
function PYQCard({ q, onLike, onDislike, onBookmark, onDownload }) {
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
            {q.exam && <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/15">{q.exam}</span>}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 px-4 py-3 flex-1">
        <div className="text-[11.5px] text-white/30">
          By <span className="text-white/55 font-medium">{q.uploader ?? "Unknown"}</span>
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
          {q.size  && <><span className="mx-1.5 opacity-40">·</span>{q.size}</>}
          {q.pages && <><span className="mx-1.5 opacity-40">·</span>{q.pages} pages</>}
        </div>

        <div className="flex items-center gap-1.5 pt-2 border-t border-white/[0.06]">
          <a href={`${BASE_URL}/${q.file_path}`} target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border border-blue-400/25 text-blue-300 bg-blue-500/[0.08] hover:bg-blue-500/[0.14] transition-colors">
            <IconEye /> View
          </a>

          <a href={`${BASE_URL}/${q.file_path}`} download target="_blank" rel="noreferrer" onClick={onDownload}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border border-emerald-400/20 text-emerald-300 bg-emerald-500/[0.07] hover:bg-emerald-500/[0.14] transition-colors">
            <IconDownload /> {q.downloads}
          </a>

          <div className="flex-1" />

          <button onClick={onLike}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border transition-all ${
              q.liked ? "bg-red-500/10 border-red-400/30 text-red-400"
                      : "bg-white/[0.04] border-white/[0.09] text-white/45 hover:text-white/80 hover:bg-white/[0.08]"}`}>
            <IconThumbUp filled={q.liked} /> {q.likes}
          </button>

          <button onClick={onDislike}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[12px] font-medium border transition-all ${
              q.disliked ? "bg-indigo-500/10 border-indigo-400/30 text-indigo-400"
                         : "bg-white/[0.04] border-white/[0.09] text-white/45 hover:text-white/80 hover:bg-white/[0.08]"}`}>
            <IconThumbDown filled={q.disliked} /> {q.dislikes}
          </button>

          <button onClick={onBookmark}
            className={`flex items-center justify-center w-8 h-8 rounded-[9px] border transition-all ${
              q.bookmarked ? "bg-amber-500/10 border-amber-400/25 text-amber-400"
                           : "bg-white/[0.04] border-white/[0.09] text-white/40 hover:text-white/80 hover:bg-white/[0.08]"}`}>
            <IconBookmark filled={q.bookmarked} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────
export default function Dashboard() {
  const [items, setItems]           = useState([]);
  const [search, setSearch]         = useState("");
  const [activeFilter, setFilter]   = useState("All");
  const [sort, setSort]             = useState("newest");
  const [recentSearches, setRecent] = useState(() => { try { return JSON.parse(localStorage.getItem("recentSearches")) || []; } catch { return []; } });
  const [toast, setToast]           = useState(null);
  const [loading, setLoading]       = useState(true);

  const user = useMemo(() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };

  // Fetch PYQs
  useEffect(() => {
  const savedBookmarks = (() => {
    try {
      return JSON.parse(localStorage.getItem("bookmarks")) || [];
    } catch {
      return [];
    }
  })();

  const hydrate = (data) =>
    data.map((d) => ({
      ...d,
      liked: false,
      disliked: false,
      bookmarked: !!savedBookmarks.find((b) => b.id === d.id),
      likes: d.likes ?? 0,
      dislikes: d.dislikes ?? 0,
      downloads: d.downloads ?? 0,
    }));

fetch(`${BASE_URL}/get_pyqs.php${user ? `?user_id=${user.id}` : ""}`)
  .then(async (res) => {
    const text = await res.text();

    console.log("SERVER RESPONSE:", text); // 🔥 debug

    try {
      const data = JSON.parse(text);
      setItems(Array.isArray(data) ? data : []);
    } catch {
      console.error("Invalid JSON:", text);
      setItems([]);
    }
  })
  .catch((err) => {
    console.error("Fetch failed:", err);
    setItems([]);
  })
  .finally(() => setLoading(false));
}, [user]);

  // Filter + sort
  const filtered = useMemo(() => {
    let r = [...items];
    if (user?.branch && user?.year && activeFilter === "All")
      r = r.filter(q => q.branch === user.branch && String(q.year) === String(user.year));
    if (activeFilter !== "All")
      r = r.filter(q => q.branch === activeFilter || q.exam === activeFilter);
   if (search) {
  const t = search.toLowerCase().trim();

  const normalize = (str) =>
    str?.toLowerCase().replace(/[^a-z0-9]/g, "");

  const searchTerm = normalize(t);

  r = r.filter(q => {
    return [q.title, q.subject, q.branch, q.exam, q.course_name]
      .some(field => {
        const value = normalize(field);
        return value.includes(searchTerm) || searchTerm.includes(value);
      });
  });
}
    if (sort === "likes")     r.sort((a, b) => b.likes - a.likes);
    else if (sort === "downloads") r.sort((a, b) => b.downloads - a.downloads);
    else r.sort((a, b) => b.id - a.id);
    return r;
  }, [items, search, activeFilter, sort, user]);

  const update = (id, fn) => setItems(prev => prev.map(q => q.id === id ? fn(q) : q));

  const handleLike = (id) => update(id, q => q.liked
    ? { ...q, liked: false, likes: q.likes - 1 }
    : { ...q, liked: true, likes: q.likes + 1, disliked: false, dislikes: q.disliked ? q.dislikes - 1 : q.dislikes });

  const handleDislike = (id) => update(id, q => q.disliked
    ? { ...q, disliked: false, dislikes: q.dislikes - 1 }
    : { ...q, disliked: true, dislikes: q.dislikes + 1, liked: false, likes: q.liked ? q.likes - 1 : q.likes });

  const handleBookmark = (id) => {
    update(id, q => ({ ...q, bookmarked: !q.bookmarked }));
    const q = items.find(i => i.id === id);
    showToast(q?.bookmarked ? "Bookmark removed" : "Bookmarked! ⭐");
    setItems(prev => {
      const updated = prev.map(i => i.id === id ? { ...i, bookmarked: !i.bookmarked } : i);
      localStorage.setItem("bookmarks", JSON.stringify(updated.filter(i => i.bookmarked)));
      window.dispatchEvent(new Event("bookmarkUpdated"));
      return updated;
    });
  };

  const handleDownload = (id) => update(id, q => ({ ...q, downloads: q.downloads + 1 }));

  const handleSearch = (e) => {
    const v = e.target.value;
    setSearch(v);
    if (!v.trim()) return;
    const lower = v.trim().toLowerCase();
    const updated = [v.trim(), ...recentSearches.filter((item) => item.toLowerCase() !== lower)].slice(0, 6);
    setRecent(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  const lastSearchTerm = recentSearches[0] || "";
  const recentSearchResults = useMemo(() => {
    if (!lastSearchTerm) return [];
    const term = lastSearchTerm.toLowerCase();
    return items.filter((q) =>
      [q.title, q.subject, q.branch, q.exam, q.courseName, q.courseCode]
        .some((field) => field?.toLowerCase().includes(term))
    ).slice(0, 6);
  }, [items, lastSearchTerm]);

  const recommendedForLastSearch = useMemo(() => {
    if (!lastSearchTerm) return [];
    const terms = lastSearchTerm.toLowerCase().split(/\s+/).filter(Boolean);
    return items
      .filter((q) =>
        terms.some((term) =>
          [q.title, q.subject, q.branch, q.exam, q.courseName, q.courseCode]
            .some((field) => field?.toLowerCase().includes(term))
        )
      )
      .filter((q) => !recentSearchResults.some((r) => r.id === q.id))
      .slice(0, 6);
  }, [items, lastSearchTerm, recentSearchResults]);

  if (loading)
    return <div className="text-white p-10 text-center bg-[#07070f] min-h-screen">Loading PYQs…</div>;

  return (
    <div className="min-h-screen bg-[#07070f] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight mb-1">📚 PYQ Library</h1>
          <p className="text-white/35 text-sm">Discover and access previous year papers</p>
        </div>

        {/* Search + Sort */}
        <div className="flex gap-3 mb-4">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"><IconSearch /></span>
            <input type="text" value={search} onChange={handleSearch}
              placeholder="Search PYQs, subjects, courses…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.09] text-white placeholder:text-white/28 text-[13.5px] focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/[0.05] transition-all" />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-black border border-white/[0.09] text-white/60 text-[13px] focus:outline-none">
            <option value="newest">Newest first</option>
            <option value="likes">Most liked</option>
            <option value="downloads">Most downloaded</option>
          </select>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 flex-wrap mb-4">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all ${
                activeFilter === f
                  ? "border-indigo-500/60 text-indigo-300 bg-indigo-500/12"
                  : "border-white/10 text-white/40 bg-white/[0.04] hover:text-white/75 hover:border-white/20"}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Recent searches */}
        {recentSearches.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-white/40 mb-2">Recent searches</p>
            <div className="flex gap-2 flex-wrap">
              {recentSearches.map((r, i) => (
                <button key={i} onClick={() => setSearch(r)}
                  className="px-3 py-1 text-xs bg-white/[0.07] border border-white/10 rounded-full text-white/60 hover:bg-white/[0.12]">
                  🕘 {r}
                </button>
              ))}
            </div>
          </div>
        )}

        {lastSearchTerm && !search && recentSearchResults.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/30 mb-1">Last searched</p>
                <h2 className="text-lg font-semibold">{lastSearchTerm}</h2>
              </div>
              <button onClick={() => setSearch(lastSearchTerm)}
                className="text-sm text-indigo-300 hover:text-white">
                Search again
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentSearchResults.map((q) => (
                <PYQCard key={q.id} q={q}
                  onLike={() => handleLike(q.id)}
                  onDislike={() => handleDislike(q.id)}
                  onBookmark={() => handleBookmark(q.id)}
                  onDownload={() => handleDownload(q.id)} />
              ))}
            </div>
          </div>
        )}

        {lastSearchTerm && !search && recommendedForLastSearch.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/30 mb-1">Recommended PDFs</p>
                <p className="text-sm text-white/50">More PDFs related to your last search</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedForLastSearch.map((q) => (
                <PYQCard key={q.id} q={q}
                  onLike={() => handleLike(q.id)}
                  onDislike={() => handleDislike(q.id)}
                  onBookmark={() => handleBookmark(q.id)}
                  onDownload={() => handleDownload(q.id)} />
              ))}
            </div>
          </div>
        )}

        <p className="text-[12.5px] text-white/30 mb-5">
          Showing <span className="text-white/60 font-medium">{filtered.length}</span> results
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(q => (
              <PYQCard key={q.id} q={q}
                onLike={() => handleLike(q.id)}
                onDislike={() => handleDislike(q.id)}
                onBookmark={() => handleBookmark(q.id)}
                onDownload={() => handleDownload(q.id)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-white/30">
            <p className="text-lg">No results found</p>
            <p className="text-sm mt-1 text-white/20">Try a different search or filter</p>
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1e1e2e] border border-indigo-500/35 text-indigo-300 text-[13px] font-medium px-4 py-2.5 rounded-xl shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}