import React, { useState } from "react";
import { FiMail, FiArrowRight, FiArrowLeft } from "react-icons/fi";

// =============================================================================
// FORGOT PASSWORD PAGE — Backend Integration Notes
// =============================================================================
//
// SENDING THE RESET LINK:
//   Replace the mock in handleSubmit() with:
//   await fetch("/api/auth/forgot-password", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ email }),
//   });
//   On success: set sent = true to show the confirmation state.
//   On error: set an error message to display under the input.
//
// ROUTING:
//   "← Back to Sign In" should navigate to your login route.
//   If using React Router: import { useNavigate } from "react-router-dom"
//   then replace window.location.href with navigate("/login")
//
// =============================================================================

const ForgotPasswordOld = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = async () => {
    if (!isValid) return;
    setLoading(true);
    setError("");

    // TODO: replace with API call
    await new Promise((r) => setTimeout(r, 900));

    setLoading(false);
    setSent(true);
  };

  const handleBack = () => {
    // TODO: replace with navigate("/") if using React Router
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col sm:flex-row min-h-110">
        {/* ── Left panel ── */}
        <div className="relative w-full sm:w-[45%] bg-slate-50 p-8 flex flex-col justify-between overflow-hidden">
          {/* Decorative blob */}
          <div className="absolute -bottom-16 -left-16 size-64 rounded-full bg-primary/5 pointer-events-none" />
          <div className="absolute -top-10 -right-10 size-40 rounded-full bg-primary/5 pointer-events-none" />

          {/* Brand */}
          <div className="flex items-center gap-2 relative z-10">
            <img
              src="/logo.png"
              alt="Kaleidoscope"
              className="size-5 object-contain"
            />
            <span className="text-xs font-bold text-primary tracking-wide">
              KaleidoscopeKids
            </span>
          </div>

          {/* Hero content */}
          <div className="relative z-10 space-y-4">
            {/* Illustration placeholder */}
            <div
              className="w-full aspect-4/3 rounded-2xl bg-linear-to-br from-sky-50 to-primary/10
              flex items-center justify-center overflow-hidden border border-slate-100"
            >
              <img
                src="/illustration.png"
                alt="illustration"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback if no image */}
              <div className="hidden flex-col items-center gap-2 text-primary/30">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="24"
                    cy="18"
                    r="6"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 38c0-6.627 5.373-12 12-12s12 5.373 12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-slate-800 leading-tight">
                A nurturing space
                <br />
                for little explorers.
              </h2>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                Our mission is to provide a safe, engaging environment where
                children develop a lifelong love for learning through discovery
                and creative play.
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center gap-1.5 relative z-10">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`rounded-full transition-all ${i === 0 ? "size-2 bg-primary" : "size-1.5 bg-slate-300"}`}
              />
            ))}
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 flex flex-col justify-center px-8 py-10">
          {!sent ? (
            <div className="space-y-6 max-w-xs">
              {/* Heading */}
              <div>
                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Forgot your password?
                </h1>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  Enter your email address and we'll send you a link to reset
                  your password.
                </p>
              </div>

              {/* Email input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">
                  Email address
                </label>
                <div className="relative">
                  <FiMail
                    size={13}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    placeholder="e.g. parent@example.com"
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
                      text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary/50
                      focus:ring-2 focus:ring-primary/10 transition-all duration-150"
                  />
                </div>
                {error && <p className="text-[11px] text-red-500">{error}</p>}
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={!isValid || loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-white
                  text-sm font-semibold rounded-xl hover:bg-primary/90 disabled:opacity-50
                  disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
              >
                {loading ? (
                  <span className="size-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                ) : (
                  <>
                    Send reset link <FiArrowRight size={14} />
                  </>
                )}
              </button>

              {/* Back to login */}
              <button
                onClick={handleBack}
                className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline
                  transition-colors duration-150 mx-auto"
              >
                <FiArrowLeft size={12} />
                Back to Sign In
              </button>
            </div>
          ) : (
            /* ── Success state ── */
            <div className="space-y-5 max-w-xs text-center">
              <div className="size-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto">
                <FiMail size={22} className="text-emerald-500" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">
                  Check your inbox
                </h1>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  We sent a password reset link to{" "}
                  <span className="font-semibold text-slate-700">{email}</span>.
                  It may take a minute to arrive.
                </p>
              </div>
              <button
                onClick={handleBack}
                className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline mx-auto"
              >
                <FiArrowLeft size={12} />
                Back to Sign In
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordOld;
