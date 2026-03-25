import {
  developerRole,
  devNavUrl,
} from "@/components/helpers/functions-general";
import AdminContainer from "@/components/pages/admin/AdminContainer";
import ChatBot from "@/components/pages/developers/chatbot/ChatBot";
import Dashboard from "@/components/pages/developers/dashboard/Dashboard";
import Feedback from "@/components/pages/developers/feedback/Feedback";
import Announcement from "@/components/pages/developers/announcement/Announcement";
import Notifications from "@/components/pages/developers/settings/notifications/Notifications";
import Other from "@/components/pages/developers/settings/user/other/Other";
import Developer from "@/components/pages/developers/settings/user/developer/Developer";
import Roles from "@/components/pages/developers/settings/user/roles/Roles";

export const routesDeveloper = [
  {
    path: `${devNavUrl}/`,
    element: <AdminContainer />,
  },
  {
    path: `${devNavUrl}/${developerRole}/dashboard`,
    element: <Dashboard />,
  },
  {
    path: `${devNavUrl}/${developerRole}/chatbot`,
    element: <ChatBot />,
  },
  {
    path: `${devNavUrl}/${developerRole}/feedback`,
    element: <Feedback />,
  },
  {
    path: `${devNavUrl}/${developerRole}/announcement`,
    element: <Announcement />,
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/notifications`,
    element: <Notifications />,
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/users`,
    element: <Other />,
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/developers`,
    element: <Developer />,
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/roles`,
    element: <Roles />,
  },
];
