import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import API from "./api";
import Navbar from "./components/Navbar";
import LoginPage from "./components/LoginPage";
import ConfessionWall from "./components/ConfessionWall";
import { Shield } from "lucide-react";

function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    API.get("/auth/me")
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null))
      .finally(() => setAuthLoading(false));
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-linear-to-br from-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-900/40 animate-pulse">
            <Shield size={32} className="text-white" />
          </div>
          <p className="text-slate-400 text-sm tracking-wide">
            Authenticating...
          </p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public route — landing page */}
        <Route
          path="/"
          element={user ? <Navigate to="/wall" replace /> : <LoginPage />}
        />

        {/* Protected route — confession wall */}
        <Route
          path="/wall"
          element={
            user ? (
              <div className="min-h-screen bg-slate-950">
                <Navbar user={user} setUser={() => {}} />
                <ConfessionWall user={user} />
              </div>
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Catch-all */}
        <Route
          path="*"
          element={<Navigate to={user ? "/wall" : "/"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
