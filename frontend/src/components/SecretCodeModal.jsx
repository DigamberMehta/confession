import { useState } from "react";
import { X, Lock } from "lucide-react";

export default function SecretCodeModal({
  title,
  description,
  onConfirm,
  onClose,
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code) return setError("Please enter the secret code.");
    setError("");
    setLoading(true);
    try {
      await onConfirm(code);
    } catch (err) {
      setError(err.message || "Incorrect secret code.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 animate-in fade-in duration-200">
      <div className="bg-linear-to-br from-slate-900 to-slate-950 border border-slate-700/60 rounded-2xl w-full max-w-sm shadow-2xl shadow-red-900/20 animate-in scale-95 duration-300">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700/50 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10">
              <Lock size={20} className="text-red-400" />
            </div>
            <h2 className="text-xl font-bold text-white">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white hover:bg-slate-800 p-1 rounded-lg transition-all duration-200"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {description && (
            <p className="text-slate-400 text-sm leading-relaxed">
              {description}
            </p>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Secret Code
            </label>
            <input
              type="password"
              placeholder="Enter your secret code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoFocus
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
              className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-semibold transition-all duration-200"
            >
              {loading ? "Verifying..." : "Confirm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
