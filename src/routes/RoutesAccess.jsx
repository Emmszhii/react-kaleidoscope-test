import { devNavUrl } from "@/components/helpers/functions-general";
import Login from "@/components/pages/access/login/Login";
import AdminContainer from "@/components/pages/admin/AdminContainer";
import Container from "@/components/pages/student/Container";

export const routesAccess = [
  {
    path: `${devNavUrl}/`,
    element: <Login />,
  },
  {
    path: `${devNavUrl}/admin`,
    element: <AdminContainer />,
  },
  {
    path: `${devNavUrl}/student`,
    element: <Container />,
  },
];
