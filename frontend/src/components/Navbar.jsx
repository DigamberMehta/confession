import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import { Shield, LogOut, MessageSquare } from "lucide-react";

export default function Navbar({ user }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await API.get("/auth/logout");
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 shadow-lg shadow-slate-900/20">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/wall"
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="p-2 rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 group-hover:shadow-lg group-hover:shadow-violet-500/30 transition-all duration-300">
            <Shield size={20} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">
            Confession Wall
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/wall"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800/50 transition-all duration-200"
          >
            <MessageSquare size={15} />
            All Confessions
          </Link>
        </nav>


        {user && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50">
              {user.photo && (
                <img
                  src={user.photo}
                  alt={user.displayName}
                  className="w-7 h-7 rounded-full ring-2 ring-violet-500/50 object-cover"
                />
              )}
              <span className="text-sm hidden sm:block text-slate-300 font-medium">
                {user.displayName}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg text-slate-300 hover:text-white bg-slate-800/30 hover:bg-red-500/10 border border-slate-700 hover:border-red-500/30 transition-all duration-300"
              title="Sign Out"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
