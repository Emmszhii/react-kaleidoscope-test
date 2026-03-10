import Login from "@/components/pages/access/login/Login";
import AdminContainer from "@/components/pages/admin/AdminContainer";
import Container from "@/components/pages/student/Container";

export const routesAccess = [
  {
    path: `/`,
    element: <Login />,
  },
  {
    path: `/admin`,
    element: <AdminContainer />,
  },
  {
    path: `/student`,
    element: <Container />,
  },
];
