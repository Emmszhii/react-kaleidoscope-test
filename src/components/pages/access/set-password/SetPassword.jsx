import webAppLogo from "@/assets/img/webAppLogo.png";
import { queryData } from "@/components/custom-hooks/queryData";
import useQueryData from "@/components/custom-hooks/useQueryData";
import { InputText } from "@/components/helpers/FormInputs";
import {
  apiVersion,
  devNavUrl,
  getUrlParam,
} from "@/components/helpers/functions-general";
import MessageError from "@/components/partials/MessageError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import { setCreatePassSuccess, setMessage } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React, { useState } from "react";
import { FaCheck, FaEye, FaEyeSlash } from "react-icons/fa";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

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

const SetPassword = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [newPasswordShown, setNewPasswordShown] = React.useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = React.useState(false);
  const navigate = useNavigate();
  const paramKey = getUrlParam().get("key");
  const queryClient = useQueryClient();
  const [lowerValidated, setLowerValidated] = React.useState(false);
  const [upperValidated, setUpperValidated] = React.useState(false);
  const [numberValidated, setNumberValidated] = React.useState(false);
  const [specialValidated, setSpecialValidated] = React.useState(false);
  const [lengthValidated, setLengthValidated] = React.useState(false);

  const { isLoading, data: key } = useQueryData(
    `${apiVersion}/user-account/key/${paramKey}`, // endpoint
    "get", // method
    "user-account-password", // key
  );

  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(`${apiVersion}/user-account/password`, "post", values),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["user-account-password"] });
      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        setIsSuccess(true);
      }
    },
  });
  const toggleNewPassword = () => {
    setNewPasswordShown(!newPasswordShown);
  };
  const toggleConfirmPassword = () => {
    setConfirmPasswordShown(!confirmPasswordShown);
  };

  const initVal = {
    new_password: "",
    confirm_password: "",
    key: paramKey,
  };

  const yupSchema = Yup.object({
    new_password: Yup.string()
      .required("Required")
      .min(8, "Password must be at least 8 characters.")
      .matches(/[a-z]/, "At least one lowercase letter.")
      .matches(/[A-Z]/, "At least one uppercase letter.")
      .matches("(?=.*[!@#$%^&*`{;:',<.>/?}_-])", "Atleast 1 special character.")
      .matches("(?=.*[0-9])", "Atleast 1 number."),
    confirm_password: Yup.string()
      .required("Required")
      .oneOf([Yup.ref("new_password"), null], "Passwords does not match."),
  });
  const handleChange = (value) => {
    const lower = new RegExp("(?=.*[a-z])");
    const upper = new RegExp("(?=.*[A-Z])");
    const number = new RegExp("(?=.*[0-9])");
    const special = new RegExp("(?=.*[!@#$%^&*`{;:',<.>/?}_-])");
    const length = new RegExp("(?=.{8,})");

    if (lower.test(value)) {
      setLowerValidated(true);
    } else {
      setLowerValidated(false);
    }
    if (upper.test(value)) {
      setUpperValidated(true);
    } else {
      setUpperValidated(false);
    }
    if (number.test(value)) {
      setNumberValidated(true);
    } else {
      setNumberValidated(false);
    }
    if (special.test(value)) {
      setSpecialValidated(true);
    } else {
      setSpecialValidated(false);
    }
    if (length.test(value)) {
      setLengthValidated(true);
    } else {
      setLengthValidated(false);
    }
  };

  React.useEffect(() => {
    dispatch(setCreatePassSuccess(true));
  }, []);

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
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col sm:flex-row min-h-[500px]">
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
                src={webAppLogo}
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
            {isSuccess ? (
              <>
                <FaCheck className="h-16 w-16 fill-success mx-auto mt-8" />
                <h2 className="mb-4 mt-2 text-lg text-center">Success!</h2>
                <p className="text-sm text-justify mb-6">
                  Your password is set and ready to use. Click the button below
                  to continue login
                </p>

                <p className="mt-2 text-sm">
                  Go back to{" "}
                  <a
                    href={`${devNavUrl}/login`}
                    className="w-full text-primary"
                  >
                    <u>Login</u>
                  </a>
                </p>
              </>
            ) : key?.count == 0 || paramKey === null || paramKey === "" ? (
              <>
                <h5>Invalid Request.</h5>
              </>
            ) : (
              <>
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
                      <Form className="max-w-xs space-y-4">
                        <div>
                          <div className="relative mb-6">
                            <label className="text-xs font-semibold text-slate-600 z-20">
                              Email Address
                            </label>
                            <div className="relative">
                              <FiMail
                                size={13}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              />
                              <input
                                type="email"
                                value={
                                  key?.count > 0
                                    ? key?.data[0].user_account_email
                                    : "--"
                                }
                                readOnly
                                className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed select-none"
                              />
                            </div>
                          </div>
                          <div className="relative mb-6">
                            <label className="text-xs font-semibold text-slate-600 z-20">
                              Password
                            </label>
                            <div className="form-input">
                              <FiLock
                                size={13}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              />
                              <InputText
                                type={newPasswordShown ? "text" : "password"}
                                name="new_password"
                                disabled={mutation.isPending}
                                onChange={(e) => handleChange(e.target.value)}
                                className="w-full pl-9 pr-10 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all duration-150"
                                placeholder="Create a strong password"
                              />
                              {props.values.new_password && (
                                <span
                                  className="text-base absolute bottom-1/2 right-2 translate-y-1/2 cursor-pointer"
                                  onClick={toggleNewPassword}
                                >
                                  {newPasswordShown ? (
                                    <FaEyeSlash />
                                  ) : (
                                    <FaEye />
                                  )}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="relative mb-6">
                            <label className="text-xs font-semibold text-slate-600 z-20">
                              Confirm Password
                            </label>
                            <div className="form-input">
                              <FiLock
                                size={13}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              />
                              <InputText
                                type={
                                  confirmPasswordShown ? "text" : "password"
                                }
                                name="confirm_password"
                                disabled={mutation.isPending}
                                onChange={(e) => handleChange(e.target.value)}
                                className="w-full pl-9 pr-10 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all duration-150"
                                placeholder="Re-enter your password"
                              />
                              {props.values.confirm_password && (
                                <span
                                  className="text-base absolute bottom-1/2 right-2 translate-y-1/2 cursor-pointer"
                                  onClick={toggleNewPassword}
                                >
                                  {confirmPasswordShown ? (
                                    <FaEyeSlash />
                                  ) : (
                                    <FaEye />
                                  )}
                                </span>
                              )}
                            </div>
                          </div>

                          {store.error && <MessageError />}

                          <div className="flex items-center gap-1 pt-3">
                            <button
                              type="submit"
                              disabled={
                                mutation.isPending ||
                                props.values.new_password === "" ||
                                props.values.confirm_password === ""
                              }
                              className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
                            >
                              {mutation.isPending ? (
                                <ButtonSpinner />
                              ) : (
                                <>
                                  Complete Registration{" "}
                                  <FiArrowRight size={14} />
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </Form>
                    );
                  }}
                </Formik>
              </>
            )}
          </div>

          <div className="max-w-xs space-y-4">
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

export default SetPassword;
