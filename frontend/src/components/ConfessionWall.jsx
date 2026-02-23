import { useState, useEffect, useMemo } from "react";
import API from "../api";
import ConfessionCard from "./ConfessionCard";
import CreateConfessionModal from "./CreateConfessionModal";
import {
  PlusCircle,
  AlertCircle,
  Search,
  TrendingUp,
  Clock,
  ThumbsUp,
  Heart,
  Laugh,
  Filter,
  X,
  MessageSquare,
  Sparkles,
  BarChart2,
} from "lucide-react";

const SORT_OPTIONS = [
  { id: "newest", label: "Newest", icon: Clock },
  { id: "oldest", label: "Oldest", icon: TrendingUp },
  { id: "likes", label: "Most Liked", icon: ThumbsUp },
  { id: "loves", label: "Most Loved", icon: Heart },
  { id: "laughs", label: "Funniest", icon: Laugh },
];

function StatCard({ icon: Icon, value, label, color }) {
  return (
    <div className="flex items-center gap-3 bg-slate-800/40 border border-slate-700/40 rounded-2xl px-5 py-4 hover:border-slate-600/60 transition-colors duration-200">
      <div className={`p-2 rounded-lg ${color} shrink-0`}>
        <Icon size={18} className="text-white" />
      </div>
      <div>
        <p className="text-white text-lg font-bold leading-none">{value}</p>
        <p className="text-slate-400 text-xs mt-0.5">{label}</p>
      </div>
    </div>
  );
}

export default function ConfessionWall({ user }) {
  const [confessions, setConfessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [search, setSearch] = useState("");

  const fetchConfessions = async () => {
    try {
      const res = await API.get("/confessions");
      setConfessions(res.data);
    } catch {
      setError("Failed to load confessions. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfessions();
  }, []);

  const handleCreated = (c) => setConfessions((p) => [c, ...p]);
  const handleUpdated = (updated) =>
    setConfessions((p) =>
      p.map((c) => (c._id === updated._id ? { ...c, ...updated } : c)),
    );
  const handleDeleted = (id) =>
    setConfessions((p) => p.filter((c) => c._id !== id));


  const stats = useMemo(() => {
    const totalLikes = confessions.reduce(
      (s, c) => s + (c.reactions?.like ?? 0),
      0,
    );
    const totalLoves = confessions.reduce(
      (s, c) => s + (c.reactions?.love ?? 0),
      0,
    );
    const totalLaughs = confessions.reduce(
      (s, c) => s + (c.reactions?.laugh ?? 0),
      0,
    );
    return { total: confessions.length, totalLikes, totalLoves, totalLaughs };
  }, [confessions]);


  const filtered = useMemo(() => {
    let list = [...confessions];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((c) => c.text.toLowerCase().includes(q));
    }
    switch (sortBy) {
      case "oldest":
        list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "likes":
        list.sort(
          (a, b) => (b.reactions?.like ?? 0) - (a.reactions?.like ?? 0),
        );
        break;
      case "loves":
        list.sort(
          (a, b) => (b.reactions?.love ?? 0) - (a.reactions?.love ?? 0),
        );
        break;
      case "laughs":
        list.sort(
          (a, b) => (b.reactions?.laugh ?? 0) - (a.reactions?.laugh ?? 0),
        );
        break;
      default:
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }
    return list;
  }, [confessions, search, sortBy]);

  return (
    <div className="min-h-screen bg-slate-950">

      <div className="bg-linear-to-b from-slate-900 to-slate-950 border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full px-3 py-1">
                  <Sparkles size={12} />
                  Anonymous Wall
                </span>
              </div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
                Confession Wall
              </h1>
              <p className="text-slate-400 mt-1 text-sm">
                {loading
                  ? "Loading…"
                  : `${stats.total} confession${stats.total !== 1 ? "s" : ""} · share yours anonymously`}
              </p>
            </div>


            <button
              onClick={() => setShowCreate(true)}
              className="group self-start md:self-auto flex items-center gap-2 bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-6 py-3 rounded-2xl shadow-xl hover:shadow-violet-500/25 transition-all duration-300 hover:scale-105"
            >
              <PlusCircle
                size={20}
                className="group-hover:rotate-90 transition-transform duration-300"
              />
              Post Anonymously
            </button>
          </div>


          {!loading && !error && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
              <StatCard
                icon={MessageSquare}
                value={stats.total}
                label="Confessions"
                color="bg-violet-500/80"
              />
              <StatCard
                icon={ThumbsUp}
                value={stats.totalLikes}
                label="Total Likes"
                color="bg-blue-500/80"
              />
              <StatCard
                icon={Heart}
                value={stats.totalLoves}
                label="Total Loves"
                color="bg-rose-500/80"
              />
              <StatCard
                icon={Laugh}
                value={stats.totalLaughs}
                label="Total Laughs"
                color="bg-amber-500/80"
              />
            </div>
          )}
        </div>
      </div>


      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Search + Sort toolbar */}
        {!loading && !error && confessions.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="text"
                placeholder="Search confessions…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700/60 rounded-xl pl-9 pr-9 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Sort pills */}
            <div className="flex items-center gap-1.5 bg-slate-800/40 border border-slate-700/40 rounded-xl p-1 overflow-x-auto">
              <Filter size={14} className="text-slate-500 ml-1 shrink-0" />
              {SORT_OPTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setSortBy(id)}
                  className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 ${
                    sortBy === id
                      ? "bg-violet-600 text-white shadow"
                      : "text-slate-400 hover:text-white hover:bg-slate-700/60"
                  }`}
                >
                  <Icon size={12} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── States ─────────────────────────────────────────── */}
        {loading && (
          <div className="text-center py-32">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full border-4 border-slate-700 border-t-violet-500 animate-spin" />
            </div>
            <p className="text-slate-400 text-base">Loading confessions…</p>
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-32 bg-red-500/5 border border-red-500/20 rounded-2xl">
            <AlertCircle size={48} className="mb-4 text-red-400" />
            <p className="text-red-400 text-lg font-medium text-center">
              {error}
            </p>
            <button
              onClick={fetchConfessions}
              className="mt-4 px-5 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl transition-all"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && confessions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 mb-6 rounded-2xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-center text-4xl">
              🤫
            </div>
            <h3 className="text-white text-2xl font-bold mb-2">
              No confessions yet
            </h3>
            <p className="text-slate-400 mb-6 max-w-xs">
              Be the first to share something anonymously. Your identity stays
              completely hidden.
            </p>
            <button
              onClick={() => setShowCreate(true)}
              className="px-6 py-3 bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-violet-500/25 transition-all duration-200"
            >
              Post First Confession
            </button>
          </div>
        )}

        {/* Search empty state */}
        {!loading &&
          !error &&
          confessions.length > 0 &&
          filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <Search size={40} className="text-slate-600 mb-4" />
              <h3 className="text-white text-lg font-semibold mb-1">
                No results found
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                No confessions match{" "}
                <span className="text-violet-400">"{search}"</span>
              </p>
              <button
                onClick={() => setSearch("")}
                className="text-sm text-violet-400 hover:text-violet-300 underline underline-offset-2"
              >
                Clear search
              </button>
            </div>
          )}

        {/* ── Confession Grid ─────────────────────────────────── */}
        {!loading && !error && filtered.length > 0 && (
          <>
            {/* Result count when searching */}
            {search && (
              <p className="text-slate-500 text-sm mb-4">
                Showing{" "}
                <span className="text-slate-300 font-medium">
                  {filtered.length}
                </span>{" "}
                result{filtered.length !== 1 ? "s" : ""} for&nbsp;
                <span className="text-violet-400">"{search}"</span>
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((c) => (
                <ConfessionCard
                  key={c._id}
                  confession={c}
                  user={user}
                  onUpdated={handleUpdated}
                  onDeleted={handleDeleted}
                />
              ))}
            </div>


            <p className="text-center text-slate-600 text-xs mt-10">
              Showing {filtered.length} of {confessions.length} confession
              {confessions.length !== 1 ? "s" : ""}
            </p>
          </>
        )}
      </div>


      {showCreate && (
        <CreateConfessionModal
          onClose={() => setShowCreate(false)}
          onCreated={handleCreated}
        />
      )}
    </div>
  );
}
