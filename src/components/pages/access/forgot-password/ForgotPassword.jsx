import webAppLogo from "@/assets/img/webAppLogo.png";
import { queryData } from "@/components/custom-hooks/queryData";
import { InputText } from "@/components/helpers/FormInputs";
import { apiVersion, devNavUrl } from "@/components/helpers/functions-general";
import {
  setError,
  setForgotPassSuccess,
  setMessage,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React, { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiMail } from "react-icons/fi";
import * as Yup from "yup";

const ForgotPassword = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [email, setEmail] = useState("");
  const [isSuccess, setIsSuccess] = React.useState(false);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(`${apiVersion}/user-account/reset`, "post", values),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["user-account"] });
      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        setIsSuccess(true);
      }
    },
  });
  const initVal = {
    item: "",
  };
  const yupSchema = Yup.object({
    item: Yup.string().trim().required("Required"),
  });

  const handleBack = () => {
    // TODO: replace with navigate("/") if using React Router
    window.location.href = `${devNavUrl}`;
  };

  React.useEffect(() => {
    dispatch(setForgotPassSuccess(true));
  }, []);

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
              src={`${webAppLogo}`}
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
          {isSuccess ? (
            <>
              {/* ── Success state ── */}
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
                    <span className="font-semibold text-slate-700">
                      {email}
                    </span>
                    . It may take a minute to arrive.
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
            </>
          ) : (
            <div className="space-y-6 max-w-xs">
              <Formik
                initialValues={initVal}
                validationSchema={yupSchema}
                onSubmit={async (values, { setSubmitting, resetForm }) => {
                  // mutate data
                  mutation.mutate(values);
                }}
              >
                {(props) => {
                  return (
                    <Form>
                      {/* Heading */}
                      <div>
                        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                          Forgot your password?
                        </h1>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          Enter your email address and we'll send you a link to
                          reset your password.
                        </p>
                      </div>

                      {/* Email input */}
                      <div className="relative space-y-1.5">
                        <div className="relative my-6">
                          <FiMail
                            size={13}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                          />
                          <InputText
                            label="Email address"
                            type="text"
                            name="item"
                            onChange={(e) => setEmail(e.target.value)}
                            required={false}
                            disabled={mutation.isPending}
                            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all duration-150"
                          />
                        </div>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
                      >
                        {mutation.isPending ? (
                          <span className="size-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                        ) : (
                          <>
                            Send reset link <FiArrowRight size={14} />
                          </>
                        )}
                      </button>
                    </Form>
                  );
                }}
              </Formik>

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
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
