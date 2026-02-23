import {
  Lock,
  MessageCircle,
  Zap,
  Shield,
  Eye,
  EyeOff,
  Heart,
  ThumbsUp,
  Laugh,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Users,
  TrendingUp,
  Star,
} from "lucide-react";

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none">
    <path d="M47.532 24.552c0-1.636-.143-3.2-.41-4.696H24.48v8.88h12.984c-.56 2.99-2.24 5.52-4.776 7.22v6h7.728c4.52-4.16 7.116-10.288 7.116-17.404z" fill="#4285F4" />
    <path d="M24.48 48c6.48 0 11.92-2.14 15.896-5.804l-7.728-6c-2.148 1.44-4.896 2.288-8.168 2.288-6.28 0-11.6-4.24-13.504-9.944H3.012v6.196C6.972 42.98 15.196 48 24.48 48z" fill="#34A853" />
    <path d="M10.976 28.54C10.48 27.1 10.2 25.572 10.2 24c0-1.572.28-3.1.776-4.54V13.264H3.012A23.96 23.96 0 000 24c0 3.876.932 7.548 2.576 10.736l7.728-6.196h.672z" fill="#FBBC05" />
    <path d="M24.48 9.516c3.536 0 6.712 1.216 9.212 3.604l6.908-6.908C36.396 2.388 30.96 0 24.48 0 15.196 0 6.972 5.02 3.012 13.264l7.964 6.196c1.904-5.704 7.224-9.944 13.504-9.944z" fill="#EA4335" />
  </svg>
);

const DEMO_CONFESSIONS = [
  {
    text: "I pretend to be confident at work but inside I'm terrified of failing every single day.",
    reactions: { like: 42, love: 28, laugh: 5 },
    time: "3h ago",
  },
  {
    text: "I still listen to the playlist my ex made for me. It's been two years.",
    reactions: { like: 89, love: 134, laugh: 3 },
    time: "1h ago",
  },
  {
    text: "I've been learning guitar for 6 months and haven't told anyone because I'm afraid I'll quit.",
    reactions: { like: 67, love: 45, laugh: 12 },
    time: "5h ago",
  },
];

export default function LoginPage() {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:3000/auth/google";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* ── Decorative blobs ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-150 h-150 bg-violet-700/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-125 h-125 bg-indigo-700/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-100 h-100 bg-purple-700/6 rounded-full blur-3xl" />
      </div>

      {/* ────────────────── HEADER ────────────────── */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-600/30">
              <Shield size={20} className="text-white" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">Confession Wall</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors duration-200">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors duration-200">How it Works</a>
            <a href="#preview" className="hover:text-white transition-colors duration-200">Preview</a>
          </nav>
          <button
            onClick={handleGoogleLogin}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-violet-600/20"
          >
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </header>

      <main className="flex-1 relative z-10">

        {/* ────────────────── HERO ────────────────── */}
        <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium px-4 py-2 rounded-full mb-8">
            <Sparkles size={14} />
            100% Anonymous · Secure · Free
          </div>

          {/* Headline */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-6 leading-[0.95]">
            Say what you{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
                really think
              </span>
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-linear-to-r from-violet-500 to-indigo-500 rounded-full opacity-60" />
            </span>
          </h1>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            A safe space to post anonymous confessions, react to others' truths, and protect your identity with a personal secret code. No judgment. No names.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <button
              onClick={handleGoogleLogin}
              className="group inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-8 py-4 rounded-2xl shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300 text-base"
            >
              <GoogleIcon />
              Continue with Google
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <a
              href="#preview"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 px-8 py-4 rounded-2xl transition-all duration-200 font-medium text-base"
            >
              <Eye size={18} />
              See Preview
            </a>
          </div>

          {/* Trust bar */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            {[
              { icon: CheckCircle, text: "No email required" },
              { icon: EyeOff, text: "Name never shown" },
              { icon: Lock, text: "Code-protected edits" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={15} className="text-violet-500" />
                {text}
              </div>
            ))}
          </div>
        </section>

        {/* ────────────────── STATS ────────────────── */}
        <section className="border-y border-slate-800/60 bg-slate-900/30">
          <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10K+", label: "Confessions Shared", icon: MessageCircle },
              { value: "50K+", label: "Reactions Given", icon: Heart },
              { value: "100%", label: "Anonymous", icon: EyeOff },
              { value: "24/7", label: "Always Online", icon: TrendingUp },
            ].map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon size={24} className="text-violet-400 mb-1" />
                <div className="text-4xl font-extrabold text-white tracking-tight">{value}</div>
                <div className="text-slate-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ────────────────── FEATURES ────────────────── */}
        <section id="features" className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-violet-400 text-sm font-medium tracking-wide uppercase mb-4">
              <Star size={14} /> Why Confession Wall
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Everything you need to speak freely
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Built with privacy and simplicity at its core. Your thoughts are safe here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: EyeOff,
                color: "from-violet-600 to-violet-800",
                glow: "shadow-violet-600/20",
                title: "Fully Anonymous",
                desc: "Your Google account is only used to authenticate — your name and photo are never displayed. Every confession appears without identity.",
                bullets: ["No public profile", "No username shown", "Google ID hidden"],
              },
              {
                icon: Lock,
                color: "from-indigo-600 to-indigo-800",
                glow: "shadow-indigo-600/20",
                title: "Secret Code Protection",
                desc: "Set a personal secret code when you post. Only someone with that code can edit or delete the confession — even we can't access it.",
                bullets: ["Minimum 4 characters", "Bcrypt hashed storage", "Wrong code = blocked"],
              },
              {
                icon: MessageCircle,
                color: "from-fuchsia-600 to-fuchsia-800",
                glow: "shadow-fuchsia-600/20",
                title: "React & Engage",
                desc: "Interact with confessions through emoji reactions. Show empathy, humor, or love — all without revealing who you are.",
                bullets: ["👍 Like  ❤️ Love  😂 Laugh", "Real-time reaction counts", "No account needed to react"],
              },
              {
                icon: Zap,
                color: "from-amber-600 to-orange-700",
                glow: "shadow-amber-600/20",
                title: "Instant Posting",
                desc: "Sign in with Google in one click and start confessing immediately. No forms to fill, no settings to configure.",
                bullets: ["One-click Google login", "Post in seconds", "No setup required"],
              },
              {
                icon: Shield,
                color: "from-emerald-600 to-teal-700",
                glow: "shadow-emerald-600/20",
                title: "Safe & Secure",
                desc: "All secret codes are hashed before storage. Your session data is encrypted. We follow best security practices.",
                bullets: ["Password hashing (bcrypt)", "Secure cookie sessions", "CORS-protected API"],
              },
              {
                icon: Users,
                color: "from-blue-600 to-cyan-700",
                glow: "shadow-blue-600/20",
                title: "Community Driven",
                desc: "Browse the wall of confessions from others. Find comfort in shared experiences and know you're not alone.",
                bullets: ["Live confession feed", "Newest first ordering", "Growing community"],
              },
            ].map(({ icon: Icon, color, glow, title, desc, bullets }) => (
              <div
                key={title}
                className="group bg-slate-800/30 border border-slate-700/50 rounded-2xl p-7 hover:bg-slate-800/60 hover:border-slate-600 transition-all duration-300 hover:shadow-2xl flex flex-col gap-4"
              >
                <div className={`inline-flex p-3 rounded-xl bg-linear-to-br ${color} shadow-lg ${glow} w-fit`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-violet-300 transition-colors duration-200">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
                <ul className="space-y-1.5 mt-auto">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs text-slate-500">
                      <CheckCircle size={13} className="text-violet-500 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ────────────────── HOW IT WORKS ────────────────── */}
        <section id="how-it-works" className="bg-slate-900/40 border-y border-slate-800/60">
          <div className="max-w-6xl mx-auto px-6 py-24">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 text-violet-400 text-sm font-medium tracking-wide uppercase mb-4">
                <Zap size={14} /> Simple Process
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                Up and running in 30 seconds
              </h2>
              <p className="text-slate-400 text-lg">No complicated setup. Just you and your thoughts.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  icon: Shield,
                  title: "Sign in with Google",
                  desc: "One click. No password. We only use Google to verify you're a real person — nothing else is stored.",
                },
                {
                  step: "02",
                  icon: Lock,
                  title: "Create a Secret Code",
                  desc: "Choose any code (min. 4 chars) before posting. This is your private key — write it down!",
                },
                {
                  step: "03",
                  icon: MessageCircle,
                  title: "Post Your Confession",
                  desc: "Write what's on your mind. It appears on the wall instantly with no name attached.",
                },
                {
                  step: "04",
                  icon: Heart,
                  title: "React & Connect",
                  desc: "Browse others' confessions, leave reactions, and feel the power of shared human experience.",
                },
              ].map(({ step, icon: Icon, title, desc }, i) => (
                <div key={step} className="relative flex flex-col items-center text-center">
                  {/* connector line */}
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px bg-linear-to-r from-violet-700/50 to-violet-700/10" />
                  )}
                  <div className="relative mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center shadow-xl">
                      <Icon size={28} className="text-violet-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center text-xs font-bold text-white">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-white font-bold mb-2">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ────────────────── PREVIEW ────────────────── */}
        <section id="preview" className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-violet-400 text-sm font-medium tracking-wide uppercase mb-4">
              <Eye size={14} /> Live Preview
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              See what's on the wall
            </h2>
            <p className="text-slate-400 text-lg">Real confessions look exactly like this — just with more emotion.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {DEMO_CONFESSIONS.map((c, i) => (
              <div
                key={i}
                className="bg-linear-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/50 rounded-2xl p-6 flex flex-col gap-4 hover:border-slate-600 hover:shadow-xl hover:shadow-violet-900/10 transition-all duration-300"
              >
                <p className="text-slate-200 text-sm leading-relaxed flex-1">{c.text}</p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
                  <div className="flex gap-2">
                    {[
                      { icon: ThumbsUp, count: c.reactions.like, color: "text-blue-400" },
                      { icon: Heart, count: c.reactions.love, color: "text-red-400" },
                      { icon: Laugh, count: c.reactions.laugh, color: "text-yellow-400" },
                    ].map(({ icon: Icon, count, color }) => (
                      <div key={color} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-700/50 border border-slate-600/40 text-xs">
                        <Icon size={13} className={color} />
                        <span className="text-slate-300 font-medium">{count}</span>
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-slate-600">{c.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA inside preview */}
          <div className="text-center">
            <p className="text-slate-500 text-sm mb-4">Want to see real confessions? Sign in to unlock the full wall.</p>
            <button
              onClick={handleGoogleLogin}
              className="group inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-base"
            >
              <GoogleIcon />
              Join the Wall
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </section>

        {/* ────────────────── FINAL CTA ────────────────── */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="relative rounded-3xl overflow-hidden bg-linear-to-br from-violet-900/60 via-indigo-900/40 to-slate-900/60 border border-violet-700/30 p-12 md:p-16 text-center">
            {/* inner glow */}
            <div className="absolute inset-0 bg-linear-to-br from-violet-600/10 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex mb-6 p-4 rounded-2xl bg-violet-600/20 border border-violet-500/20">
                <Sparkles size={36} className="text-violet-300" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                Ready to confess?
              </h2>
              <p className="text-slate-400 text-xl mb-10 max-w-lg mx-auto">
                Join thousands who have found relief in sharing their truth anonymously.
              </p>
              <button
                onClick={handleGoogleLogin}
                className="group inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-gray-800 font-bold px-10 py-5 rounded-2xl shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300 text-lg"
              >
                <GoogleIcon />
                Start Confessing Free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <p className="mt-5 text-slate-600 text-sm">No credit card. No setup. Instant access.</p>
            </div>
          </div>
        </section>

      </main>

      {/* ────────────────── FOOTER ────────────────── */}
      <footer className="border-t border-slate-800/60 bg-slate-950/80">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-linear-to-br from-violet-600 to-indigo-600">
              <Shield size={16} className="text-white" />
            </div>
            <span className="font-bold text-slate-300 text-sm">Confession Wall</span>
          </div>
          <p className="text-slate-600 text-sm">Share freely. Judge less. Stay anonymous.</p>
          <div className="flex items-center gap-5 text-sm text-slate-600">
            <span className="flex items-center gap-1"><Lock size={12} /> Encrypted</span>
            <span className="flex items-center gap-1"><EyeOff size={12} /> Anonymous</span>
            <span className="flex items-center gap-1"><Shield size={12} /> Secure</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
