import React, { useState } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";

// =============================================================================
// SET PASSWORD PAGE — New User Registration
// =============================================================================
//
// TOKEN & EMAIL FROM URL:
//   const params = new URLSearchParams(window.location.search);
//   const token  = params.get("token");
//   const email  = params.get("email");   // pre-fill the email field (read-only)
//
//   Or with React Router:
//   const [searchParams] = useSearchParams();
//   const token = searchParams.get("token");
//   const email = searchParams.get("email");
//
// SUBMITTING:
//   Replace the mock in handleSubmit() with:
//   await fetch("/api/auth/set-password", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ token, password }),
//   });
//   On success: redirect to /login or the dashboard.
//   On error: display an error message.
//
// ROUTING:
//   Register at: /set-password  (in RoutesAccess.jsx)
//   import SetPassword from "../pages/access/set-password/SetPassword";
//   <Route path="/set-password" element={<SetPassword />} />
//
// =============================================================================

const rules = [
  {
    id: "length",
    label: "Must be at least 8 characters long",
    test: (p) => p.length >= 8,
  },
  {
    id: "upper",
    label: "Contains at least one uppercase letter",
    test: (p) => /[A-Z]/.test(p),
  },
  {
    id: "special",
    label: "Contains at least one number or special character",
    test: (p) => /[0-9!@#$%^&*]/.test(p),
  },
];

const PasswordInput = ({ value, onChange, placeholder }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <FiLock
        size={13}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-9 pr-10 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
          text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary/50
          focus:ring-2 focus:ring-primary/10 transition-all duration-150"
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
      >
        {show ? <FiEyeOff size={13} /> : <FiEye size={13} />}
      </button>
    </div>
  );
};

const SetPasswordOld = () => {
  // TODO: pull from URL params — see notes above
  const prefillEmail = "sarah.johnson@example.com";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const passedRules = rules.filter((r) => r.test(password));
  const allRulesMet = passedRules.length === rules.length;
  const passwordsMatch = password === confirm && confirm.length > 0;
  const canSubmit = allRulesMet && passwordsMatch && !loading;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError("");
    // TODO: replace with API call
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col sm:flex-row min-h-125">
        {/* ── Left panel ── */}
        <div className="relative w-full sm:w-[42%] bg-primary flex flex-col justify-between p-8 overflow-hidden">
          {/* Grid texture */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Brand */}
          <div className="flex items-center gap-2 relative z-10">
            <div className="size-7 rounded-lg bg-white/20 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Kaleidoscope"
                className="size-4 object-contain"
              />
            </div>
            <span className="text-xs font-bold text-white tracking-wide">
              KaleidoscopeKids
            </span>
          </div>

          {/* Tagline */}
          <div className="relative z-10 space-y-3">
            <h2 className="text-2xl font-extrabold text-white leading-tight">
              Nurturing
              <br />
              curiosity, one child
              <br />
              at a time.
            </h2>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Join our vibrant community where every child's potential is
              celebrated through creative play and structured learning.
            </p>
          </div>

          {/* Social proof */}
          <div className="relative z-10 flex items-center gap-2.5">
            {/* Avatar stack */}
            <div className="flex -space-x-2">
              {["bg-sky-300", "bg-violet-300", "bg-rose-300"].map((c, i) => (
                <div
                  key={i}
                  className={`size-7 rounded-full border-2 border-primary ${c} flex items-center justify-center text-white text-[9px] font-bold`}
                >
                  {["A", "B", "C"][i]}
                </div>
              ))}
            </div>
            <p className="text-[10px] text-white/80 font-medium">
              Join 500+ local families
            </p>
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 flex flex-col justify-center px-8 py-10 space-y-5">
          <div className="max-w-xs space-y-1">
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Welcome to
              <br />
              Kaleidoscope!
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed">
              Set up your password to complete your account registration.
            </p>
          </div>

          <div className="max-w-xs space-y-4">
            {/* Email (read-only) */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600">
                Email Address
              </label>
              <div className="relative">
                <FiMail
                  size={13}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="email"
                  value={prefillEmail}
                  readOnly
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl
                    text-slate-500 cursor-not-allowed select-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600">
                Password
              </label>
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
              />
              {/* Inline rules */}
              {password.length > 0 && (
                <ul className="space-y-1 pt-1">
                  {rules.map((rule) => {
                    const passed = rule.test(password);
                    return (
                      <li key={rule.id} className="flex items-center gap-1.5">
                        <span
                          className={`size-3 rounded-full shrink-0 flex items-center justify-center transition-colors
                          ${passed ? "bg-emerald-500" : "bg-slate-200"}`}
                        >
                          {passed && (
                            <svg
                              width="6"
                              height="5"
                              viewBox="0 0 6 5"
                              fill="none"
                            >
                              <path
                                d="M1 2.5L2.2 3.8L5 1"
                                stroke="white"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                        <span
                          className={`text-[10px] transition-colors ${passed ? "text-emerald-600" : "text-slate-400"}`}
                        >
                          {rule.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Confirm password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600">
                Confirm Password
              </label>
              <PasswordInput
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter your password"
              />
              {confirm.length > 0 && !passwordsMatch && (
                <p className="text-[11px] text-red-500">
                  Passwords do not match.
                </p>
              )}
            </div>

            {error && <p className="text-[11px] text-red-500">{error}</p>}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-white
                text-sm font-semibold rounded-xl hover:bg-primary/90 disabled:opacity-50
                disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
            >
              {loading ? (
                <span className="size-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              ) : (
                <>
                  {" "}
                  Complete Registration <FiArrowRight size={14} />{" "}
                </>
              )}
            </button>

            {/* Help */}
            <p className="text-center text-[10px] text-slate-400">
              Need help?{" "}
              <a
                href="mailto:support@kaleidoscope.com"
                className="text-primary hover:underline font-medium"
              >
                Contact Support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetPasswordOld;
