import { devBaseImgUrl, devBaseUrl } from "@/components/helpers/functions-general";
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaLock, FaArrowRight } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email address is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      setAuthError("");

      const isStudent =
        values.email.toLowerCase() === "student@mail.com" &&
        values.password === "student";

      const isAdmin =
        values.email.toLowerCase() === "admin@mail.com" &&
        values.password === "admin123";

      if (isStudent) {
        navigate("/portal/student");
      } else if (isAdmin) {
        navigate("/portal/admin");
      } else {
        setAuthError("Invalid email or password. Please try again.");
        setSubmitting(false);
      }
    },
  });

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="flex h-screen overflow-hidden font-display">
      {/* Left Branding Section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary/10 items-center justify-center p-12">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-lg text-center lg:text-left">
          <div className="flex items-center gap-3 mb-8 justify-center lg:justify-start">
            <div className="size-12 bg-light text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 p-2">
              <img src={`${devBaseImgUrl}/logo.png`} alt="logo" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Kaleidoscope Kids Learning Center
            </h1>
          </div>
          <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-900 mb-6">
            A nurturing space for little explorers to learn and grow.
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Kaleidoscope Kids Learning Center offers a nurturing environment
            where children explore, learn, and develop essential skills through
            play and structured activities.
          </p>
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
            <img
              alt="Kids learning in a colorful classroom environment"
              className="w-full h-auto object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa2fG8Fxpg6s3boNS26vgxvamYUnjet7lgV63fRTFaF6-F88OKKrH_ZAWb01mPFZLwyMfAVqjH_uurEszE5Lxh3tOkGa8gSCJdZ8LKnqq1aIiqHtaincyf9hec_ExeYD6wgpWzP5i-3XIioo7Qcq0UXvF-BoHPG4TudesWSMzmeGgwiP60B1UOUOO98eqkUd4MKEfLBxEwEBEMhQsW5qq3sZUkbLxlIjPOLTeC-kdd5WzTyfseGjMggxbgA59T-zhG0AicmOhy7_UC"
            />
          </div>
        </div>
      </div>

      {/* Right Login Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-5 py-6 sm:px-12 sm:py-8 bg-white overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-6 sm:mb-8">
            <div className="size-9 sm:size-12 bg-light text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 p-1.5 sm:p-2 shrink-0">
              <img src={`${devBaseImgUrl}/logo.png`} alt="" />
            </div>
            <span className="text-base sm:text-xl font-bold leading-tight">
              Kaleidoscope Kids Learning Center
            </span>
          </div>

          <div className="mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-1 sm:mb-2">
              Welcome back
            </h2>
            <p className="text-sm sm:text-base text-slate-500">Log in to your account to continue</p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
            {/* Auth Error Banner */}
            {authError && (
              <div className="flex items-center gap-2.5 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl">
                <span className="text-red-500 shrink-0">
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <p className="text-sm text-red-600">{authError}</p>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label
                className="block text-sm font-semibold text-slate-700 mb-1.5"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  <FaEnvelope />
                </span>
                <input
                  className={`w-full pl-10 pr-4 py-3 sm:py-3.5 bg-light-gray border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900 placeholder:text-slate-400 text-sm sm:text-base ${
                    formik.touched.email && formik.errors.email
                      ? "border-red-400 focus:ring-red-200 focus:border-red-400"
                      : "border-slate-200"
                  }`}
                  id="email"
                  name="email"
                  placeholder="name@company.com"
                  type="email"
                  value={formik.values.email}
                  onChange={(e) => {
                    setAuthError("");
                    formik.handleChange(e);
                  }}
                  onBlur={formik.handleBlur}
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <p className="mt-1 text-xs text-red-500">{formik.errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label
                  className="block text-sm font-semibold text-slate-700"
                  htmlFor="password"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => navigate(`/portal/forgot-password`)}
                  className="text-sm font-bold text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  <FaLock />
                </span>
                <input
                  className={`w-full pl-10 pr-12 py-3 sm:py-3.5 bg-light-gray border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900 placeholder:text-slate-400 text-sm sm:text-base ${
                    formik.touched.password && formik.errors.password
                      ? "border-red-400 focus:ring-red-200 focus:border-red-400"
                      : "border-slate-200"
                  }`}
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                  value={formik.values.password}
                  onChange={(e) => {
                    setAuthError("");
                    formik.handleChange(e);
                  }}
                  onBlur={formik.handleBlur}
                />
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  type="button"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="mt-1 text-xs text-red-500">{formik.errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              className="w-full py-3.5 sm:py-4 px-6 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed text-sm sm:text-base"
              type="submit"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Signing In..." : "Sign In"}
              {!formik.isSubmitting && (
                <span className="group-hover:translate-x-1 transition-transform">
                  <FaArrowRight size={14} />
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;