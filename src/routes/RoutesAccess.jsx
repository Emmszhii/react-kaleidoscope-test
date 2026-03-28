import ForgotPassword from "@/components/pages/access/forgot-password/ForgotPassword";
import Login from "@/components/pages/access/login/Login";
import ResetPassword from "@/components/pages/access/reset-password/ResetPassword";
import SetPassword from "@/components/pages/access/set-password/SetPassword";
import Container from "@/components/pages/student-old/Container";

export const routesAccess = [
  {
    path: `/portal`,
    element: <Login />,
  },
  {
    path: `/portal/login`,
    element: <Login />,
  },
  {
    path: `/portal/forgot-password`,
    element: <ForgotPassword />,
  },
  {
    path: `/portal/reset-password`, // expects ?token=xxx in the URL
    element: <ResetPassword />,
  },
  {
    path: `/portal/create-password`, // expects ?token=xxx&email=xxx in the URL
    element: <SetPassword />,
  },
  {
    path: `/portal/student`,
    element: <Container />,
  },
];
