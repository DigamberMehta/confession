import { useState } from "react";
import API from "../api";
import SecretCodeModal from "./SecretCodeModal";
import {
  ThumbsUp,
  Heart,
  Laugh,
  Edit2,
  Trash2,
  Clock,
  UserCircle2,
  Quote,
  Lock,
  X,
  Save,
} from "lucide-react";

const REACTIONS = [
  {
    type: "like",
    icon: ThumbsUp,
    label: "Like",
    activeClass: "bg-blue-500/15 border-blue-500/40 text-blue-400",
    iconClass: "text-blue-400",
    hoverClass:
      "hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400",
  },
  {
    type: "love",
    icon: Heart,
    label: "Love",
    activeClass: "bg-rose-500/15 border-rose-500/40 text-rose-400",
    iconClass: "text-rose-400",
    hoverClass:
      "hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-400",
  },
  {
    type: "laugh",
    icon: Laugh,
    label: "Haha",
    activeClass: "bg-amber-500/15 border-amber-500/40 text-amber-400",
    iconClass: "text-amber-400",
    hoverClass:
      "hover:bg-amber-500/10 hover:border-amber-500/30 hover:text-amber-400",
  },
];

// Pick a deterministic accent color per confession id
const ACCENTS = [
  "from-violet-500 to-indigo-500",
  "from-rose-500 to-pink-500",
  "from-blue-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-fuchsia-500 to-purple-500",
];
function accentFor(id = "") {
  let n = 0;
  for (let i = 0; i < id.length; i++) n += id.charCodeAt(i);
  return ACCENTS[n % ACCENTS.length];
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export default function ConfessionCard({
  confession,
  user,
  onUpdated,
  onDeleted,
}) {
  const [reactions, setReactions] = useState(confession.reactions);
  const [activeModal, setActiveModal] = useState(null); // 'edit' | 'delete'
  const [editText, setEditText] = useState(confession.text);
  const [loadingReaction, setLoadingReaction] = useState(null);

  const accent = accentFor(confession._id);
  const totalReactions =
    (reactions.like ?? 0) + (reactions.love ?? 0) + (reactions.laugh ?? 0);

  const handleReact = async (type) => {
    if (loadingReaction) return;
    setLoadingReaction(type);
    try {
      const res = await API.post(`/confessions/${confession._id}/react`, {
        type,
      });
      setReactions(res.data.reactions);
    } catch {
      /* silent */
    } finally {
      setLoadingReaction(null);
    }
  };

  const handleDelete = async (secretCode) => {
    await API.delete(`/confessions/${confession._id}`, { data: { secretCode } })
      .then(() => onDeleted(confession._id))
      .catch((err) => {
        throw new Error(err.response?.data?.error || "Incorrect secret code.");
      });
  };

  const handleEdit = async (secretCode) => {
    if (!editText.trim()) throw new Error("Please enter updated text.");
    const res = await API.put(`/confessions/${confession._id}`, {
      text: editText,
      secretCode,
    }).catch((err) => {
      throw new Error(err.response?.data?.error || "Incorrect secret code.");
    });
    onUpdated(res.data);
    setActiveModal(null);
  };

  return (
    <>

      <div className="relative flex flex-col bg-slate-900 border border-slate-700/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-violet-900/20 hover:border-slate-600/70 transition-all duration-300 group">
        {/* Top accent bar */}
        <div className={`h-1 w-full bg-linear-to-r ${accent}`} />

        {/* Card body */}
        <div className="flex flex-col flex-1 p-5 gap-4">

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full bg-linear-to-br ${accent} flex items-center justify-center shrink-0`}
              >
                <UserCircle2 size={16} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">
                Anonymous
              </span>
            </div>

            {user && (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                  onClick={() => {
                    setEditText(confession.text);
                    setActiveModal("edit");
                  }}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 transition-all duration-150"
                  title="Edit"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  onClick={() => setActiveModal("delete")}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Quote body */}
          <div className="relative flex-1">
            <Quote
              size={20}
              className="absolute -top-1 -left-1 text-slate-700"
            />
            <p className="text-slate-100 text-base leading-relaxed pl-5 wrap-break-word min-h-12">
              {confession.text}
            </p>
          </div>

          {/* Reactions */}
          <div className="flex flex-wrap gap-2">
            {REACTIONS.map(
              ({ type, icon: Icon, label, iconClass, hoverClass }) => (
                <button
                  key={type}
                  onClick={() => handleReact(type)}
                  disabled={!!loadingReaction}
                  title={label}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium
                  bg-slate-800/60 border-slate-700/50 text-slate-400
                  ${hoverClass}
                  disabled:opacity-50 transition-all duration-200 hover:scale-105 active:scale-95`}
                >
                  <Icon
                    size={14}
                    className={`${iconClass} ${loadingReaction === type ? "animate-pulse" : ""}`}
                  />
                  <span>{reactions[type]}</span>
                </button>
              ),
            )}
          </div>


          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Clock size={12} />
              {timeAgo(confession.createdAt)}
            </div>
            {totalReactions > 0 && (
              <span className="text-xs text-slate-500">
                {totalReactions} reaction{totalReactions !== 1 ? "s" : ""}
              </span>
            )}
          </div>
        </div>
      </div>


      {activeModal === "edit" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="bg-slate-900 border border-slate-700/60 rounded-2xl w-full max-w-lg shadow-2xl shadow-black/60 overflow-hidden">
            {/* Header */}
            <div className={`h-1 bg-linear-to-r ${accent}`} />
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className={`p-1.5 rounded-lg bg-linear-to-br ${accent}`}>
                  <Edit2 size={14} className="text-white" />
                </div>
                <h2 className="text-base font-bold text-white">
                  Edit Confession
                </h2>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              {/* Text area */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Updated confession
                </label>
                <textarea
                  rows={4}
                  maxLength={1000}
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full bg-slate-800/70 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 resize-none transition"
                />
                <p className="text-right text-xs text-slate-600 mt-1">
                  {editText.length}/1000
                </p>
              </div>

              {/* Secret code */}
              <EditCodeInput
                onSubmit={handleEdit}
                onCancel={() => setActiveModal(null)}
                accent={accent}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Modal ───────────────────────────────────────── */}
      {activeModal === "delete" && (
        <SecretCodeModal
          title="Delete Confession"
          description="Enter your secret code to permanently delete this confession."
          onConfirm={handleDelete}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
}

function EditCodeInput({ onSubmit, onCancel, accent }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    if (!code) return setError("Enter your secret code.");
    setError("");
    setLoading(true);
    try {
      await onSubmit(code);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handle} className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Secret code
        </label>
        <div className="relative">
          <Lock
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type={show ? "text" : "password"}
            placeholder="Your secret code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full bg-slate-800/70 border border-slate-700 rounded-xl pl-9 pr-20 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300 transition-colors px-1"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {error && (
        <p className="flex items-center gap-2 text-red-400 text-sm bg-red-500/8 border border-red-500/20 rounded-xl px-4 py-2.5">
          <X size={14} className="shrink-0" /> {error}
        </p>
      )}

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-all text-sm font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading || !code}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-linear-to-r ${accent} disabled:opacity-40 text-white text-sm font-semibold transition-all hover:opacity-90 hover:scale-[1.02] active:scale-95`}
        >
          <Save size={14} />
          {loading ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
