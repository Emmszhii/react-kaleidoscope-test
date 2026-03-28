import React, { useState } from "react";
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";

// =============================================================================
// RESET PASSWORD PAGE — Backend Integration Notes
// =============================================================================
//
// TOKEN FROM URL:
//   Extract the reset token from the URL query params:
//   const token = new URLSearchParams(window.location.search).get("token");
//   Or with React Router: const { token } = useParams();
//
// SUBMITTING:
//   Replace the mock in handleSubmit() with:
//   await fetch("/api/auth/reset-password", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ token, password }),
//   });
//   On success: set done = true to show confirmation state.
//   On error (expired/invalid token): show an error message.
//
// ROUTING:
//   "← Back to Login" → navigate("/login") with React Router
//   Register this page at: /reset-password  (in RoutesAccess.jsx)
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

const PasswordInput = ({ value, onChange, placeholder, id }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <FiLock
        size={13}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
      <input
        id={id}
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

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const passedRules = rules.filter((r) => r.test(password));
  const allRulesMet = passedRules.length === rules.length;
  const passwordsMatch = password === confirm && confirm.length > 0;
  const canSubmit = allRulesMet && passwordsMatch && !loading;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError("");

    // TODO: replace with API call — see notes above
    await new Promise((r) => setTimeout(r, 900));

    setLoading(false);
    setDone(true);
  };

  const handleBack = () => {
    // TODO: replace with navigate("/login") if using React Router
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col sm:flex-row min-h-120">
        {/* ── Left panel ── */}
        <div className="relative w-full sm:w-[45%] bg-primary flex flex-col justify-between p-8 overflow-hidden">
          {/* Grid texture overlay */}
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

          {/* Illustration */}
          <div className="relative z-10 flex-1 flex items-center justify-center py-6">
            <div className="w-full max-w-50 aspect-square rounded-2xl overflow-hidden">
              <img
                src="/illustration-kids.png"
                alt="children illustration"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
          </div>

          {/* Text */}
          <div className="relative z-10 space-y-2">
            <h2 className="text-xl font-extrabold text-white leading-tight">
              Your Child's Safety is Our
              <br />
              Priority.
            </h2>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Securing your account helps us maintain a safe and playful
              learning environment for every child.
            </p>
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 flex flex-col justify-between px-8 py-10">
          {!done ? (
            <>
              <div className="space-y-5 max-w-xs">
                {/* Heading */}
                <div>
                  <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                    Reset your password
                  </h1>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Choose a strong password to secure your account.
                  </p>
                </div>

                {/* New password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">
                    New Password
                  </label>
                  <PasswordInput
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>

                {/* Confirm password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">
                    Confirm New Password
                  </label>
                  <PasswordInput
                    id="confirm"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="••••••••"
                  />
                  {confirm.length > 0 && !passwordsMatch && (
                    <p className="text-[11px] text-red-500">
                      Passwords do not match.
                    </p>
                  )}
                </div>

                {/* Password rules */}
                <ul className="space-y-1.5">
                  {rules.map((rule) => {
                    const passed = rule.test(password);
                    return (
                      <li key={rule.id} className="flex items-center gap-2">
                        <span
                          className={`size-3.5 rounded-full flex items-center justify-center shrink-0 transition-colors
                          ${passed ? "bg-emerald-500" : "bg-slate-200"}`}
                        >
                          {passed && (
                            <svg
                              width="7"
                              height="5"
                              viewBox="0 0 7 5"
                              fill="none"
                            >
                              <path
                                d="M1 2.5L2.8 4.3L6 1"
                                stroke="white"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                        <span
                          className={`text-[10px] transition-colors ${passed ? "text-emerald-600 font-medium" : "text-slate-400"}`}
                        >
                          {rule.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>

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
                    "Update Password"
                  )}
                </button>

                {/* Back */}
                <button
                  onClick={handleBack}
                  className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline mx-auto"
                >
                  <FiArrowLeft size={12} />
                  Back to Login
                </button>
              </div>

              {/* Support footer */}
              <p className="text-[10px] text-slate-400 mt-8 max-w-xs">
                Having trouble? Contact our support team at{" "}
                <a
                  href="mailto:support@kaleidoscope.com"
                  className="text-primary hover:underline"
                >
                  support@kaleidoscope.com
                </a>
              </p>
            </>
          ) : (
            /* ── Success state ── */
            <div className="flex flex-col items-center justify-center h-full gap-5 max-w-xs mx-auto text-center">
              <div className="size-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                <FiCheckCircle size={24} className="text-emerald-500" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">
                  Password updated!
                </h1>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  Your password has been reset successfully. You can now sign in
                  with your new password.
                </p>
              </div>
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-sm font-semibold
                  rounded-xl hover:bg-primary/90 transition-all shadow-sm"
              >
                Back to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
