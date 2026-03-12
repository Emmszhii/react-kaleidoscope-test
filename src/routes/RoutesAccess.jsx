import Login          from "@/components/pages/access/login/Login";
import ForgotPassword from "@/components/pages/access/forgot-password/ForgotPassword";
import ResetPassword  from "@/components/pages/access/reset-password/ResetPassword";
import SetPassword    from "@/components/pages/access/set-password/SetPassword";
import AdminContainer from "@/components/pages/admin/AdminContainer";
import Container      from "@/components/pages/student/Container";

export const routesAccess = [
  {
    path: `${devNavUrl}/`,
    element: <Login />,
  },
  {
    path: `/forgot-password`,
    element: <ForgotPassword />,
  },
  {
    path: `/reset-password`,   // expects ?token=xxx in the URL
    element: <ResetPassword />,
  },
  {
    path: `/set-password`,     // expects ?token=xxx&email=xxx in the URL
    element: <SetPassword />,
  },
  {
    path: `/admin`,
    element: <AdminContainer />,
  },
  {
    path: `${devNavUrl}/student`,
    element: <Container />,
  },
];