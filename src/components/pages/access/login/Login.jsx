import webAppLogo from "@/assets/img/webAppLogo.png";
import { queryData } from "@/components/custom-hooks/queryData";
import useAccountLogin from "@/components/custom-hooks/useAccountLogin";
import { InputText } from "@/components/helpers/FormInputs";
import {
  apiVersion,
  devNavUrl,
  setStorageRoute,
} from "@/components/helpers/functions-general";
import { checkRoleToRedirect } from "@/components/helpers/login-functions";
import MessageError from "@/components/partials/MessageError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import FetchingSpinner from "@/components/partials/spinners/FetchingSpinner";
import {
  setCredentials,
  setError,
  setIsLogin,
  setMessage,
  setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Formik, useFormik } from "formik";
import React from "react";
import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";

const Login = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [passwordShown, setPasswordShown] = React.useState(false);
  const navigate = useNavigate();
  const { loginLoading } = useAccountLogin(navigate);
  const formik = useFormik({});

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(`${apiVersion}/user-account/login`, "post", values),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["user-account"] });

      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        if (store.isLogin) {
          delete data.data[0]?.user_account_password;
          delete data.data[0]?.role_description;
          delete data.data[0]?.role_created;
          delete data.data[0]?.role_datetime;

          dispatch(setError(false));
          dispatch(setMessage(""));
          dispatch(setCredentials(data.data[0]));
          setStorageRoute(data.data[1]);
          dispatch(setIsLogin(false));
          checkRoleToRedirect(navigate, data.data[0]);
        }
      }
    },
  });

  

  const togglePassword = () => {
    setPasswordShown(!passwordShown);
  };

  const initVal = {
    user_account_email: "",
    password: "",
  };

  const yupSchema = Yup.object({
    user_account_email: Yup.string()
      .trim()
      .required("Required")
      .email("Invalid email"),
    password: Yup.string().trim().required("Required"),
  });

  React.useEffect(() => {
    dispatch(setError(false));
    dispatch(setSuccess(false));
    dispatch(setMessage(""));
  }, []);

  return (
    <>
      {loginLoading ? (
        <FetchingSpinner />
      ) : (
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
                  <img src={`${webAppLogo}`} alt="logo" />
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
                where children explore, learn, and develop essential skills
                through play and structured activities.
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
                  <img src={`${webAppLogo}`} alt="" />
                </div>
                <span className="text-base sm:text-xl font-bold leading-tight">
                  Kaleidoscope Kids Learning Center
                </span>
              </div>

              <div className="mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-1 sm:mb-2">
                  Welcome back
                </h2>
                <p className="text-sm sm:text-base text-slate-500">
                  Log in to your account to continue
                </p>
              </div>

              <Formik
                initialValues={initVal}
                validationSchema={yupSchema}
                onSubmit={async (values, { setSubmitting, resetForm }) => {
                  // mutate data
                  mutation.mutate(values);
                  dispatch(setError(false));
                }}
              >
                {(props) => {
                  return (
                    <Form className="space-y-4 sm:space-y-5">
                      <div>
                        <div className="form-input mb-4">
                          <span className="absolute left-4 top-10 -translate-y-1/2 text-slate-400 text-sm">
                            <FaEnvelope />
                          </span>
                          <InputText
                            label="Email Address"
                            type="text"
                            name="user_account_email"
                            className="w-full pl-10 pr-4 py-3 sm:py-3.5 bg-light-gray border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900 placeholder:text-slate-400 text-sm sm:text-base"
                            placeholder="name@company.com"
                            required={false}
                            disabled={mutation.isPending}
                          />
                        </div>
                        <div className="form-input mb-4">
                          <span className="absolute left-4 top-10 -translate-y-1/2 text-slate-400 text-sm">
                            <FaLock />
                          </span>
                          <InputText
                            label="Password"
                            type={passwordShown ? "text" : "password"}
                            name="password"
                            required={false}
                            disabled={mutation.isPending}
                            className="w-full pl-10 pr-12 py-3 sm:py-3.5 bg-light-gray border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900 placeholder:text-slate-400 text-sm sm:text-base"
                            placeholder="******"
                          />
                          {props.values.password && (
                            <span
                              className="text-base absolute top-10 right-2 -translate-y-1/2 cursor-pointer"
                              onClick={togglePassword}
                            >
                              {passwordShown ? (
                                <FaEyeSlash className="fill-gray-400" />
                              ) : (
                                <FaEye className="fill-gray-400" />
                              )}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`${devNavUrl}/forgot-password`}
                          className="text-sm font-bold text-primary hover:underline"
                        >
                          Forgot password?
                        </Link>

                        {store.error && <MessageError />}

                        <div className="flex items-center gap-1 pt-3">
                          <button
                            type="submit"
                            disabled={mutation.isPending || !props.dirty}
                            className="w-full py-4 md:py-2 px-6 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed text-sm sm:text-base"
                          >
                            {mutation.isPending ? <ButtonSpinner /> : "Login"}
                          </button>
                        </div>
                      </div>
                    </Form>
                  );
                }}
              </Formik>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
