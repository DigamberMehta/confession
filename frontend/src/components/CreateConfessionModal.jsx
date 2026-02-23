import { useState } from "react";
import API from "../api";
import { X, Send } from "lucide-react";

export default function CreateConfessionModal({ onClose, onCreated }) {
  const [text, setText] = useState("");
  const [secretCode, setSecretCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!text.trim()) return setError("Please enter your confession.");
    if (secretCode.length < 4)
      return setError("Secret code must be at least 4 characters.");

    setLoading(true);
    try {
      const res = await API.post("/confessions", { text, secretCode });
      onCreated(res.data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to post confession.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 animate-in fade-in duration-200">
      <div className="bg-linear-to-br from-slate-900 to-slate-950 border border-slate-700/60 rounded-2xl w-full max-w-lg shadow-2xl shadow-violet-900/20 animate-in scale-95 duration-300">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700/50 bg-slate-900/50">
          <h2 className="text-xl font-bold text-white">New Confession</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white hover:bg-slate-800 p-1 rounded-lg transition-all duration-200"
          >
            <X size={20} />
          </button>
        </div>


        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Your Confession
            </label>
            <textarea
              rows={5}
              maxLength={1000}
              placeholder="What's on your mind? Share anonymously..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none transition-all duration-200"
            />
            <p className="text-right text-xs text-slate-500 mt-1">
              {text.length}/1000
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Secret Code
              <span className="ml-2 text-xs text-slate-500 font-normal">
                (min. 4 characters — save this to edit/delete)
              </span>
            </label>
            <input
              type="password"
              placeholder="Enter a secret code"
              value={secretCode}
              onChange={(e) => setSecretCode(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-slate-600/50 text-slate-300 hover:text-white hover:bg-slate-800/50 hover:border-slate-500 transition-all duration-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              <Send
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
              {loading ? "Posting..." : "Post Anonymously"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
