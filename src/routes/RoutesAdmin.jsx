import { devNavUrl } from "@/components/helpers/functions-general";
import Navigation from "@/components/pages/admin/Navigation";

export const routesAdmin = [
  {
    path: `${devNavUrl}/`,
    element: <Navigation />,
  },
];
