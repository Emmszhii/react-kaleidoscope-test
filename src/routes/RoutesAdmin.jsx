import AdminContainer from "@/components/pages/admin/AdminContainer";
import Dashboard from "@/components/pages/developers/dashboard/Dashboard";

export const routesAdmin = [
  {
    path: `/portal/admin`,
    element: <AdminContainer />,
  },
  {
    path: `/portal/admin/dashboard`,
    element: <Dashboard />,
  },
];
