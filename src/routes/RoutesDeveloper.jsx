import {
  developerRole,
  devNavUrl,
} from "@/components/helpers/functions-general";
import AdminContainer from "@/components/pages/admin/AdminContainer";
import Announcement from "@/components/pages/developers/announcement/Announcement";
import ChatBot from "@/components/pages/developers/chatbot/ChatBot";
import Dashboard from "@/components/pages/developers/dashboard/Dashboard";
import Feedback from "@/components/pages/developers/feedback/Feedback";
import Notifications from "@/components/pages/developers/settings/notifications/Notifications";
import Roles from "@/components/pages/developers/settings/user/roles/Roles";
import UserAccount from "@/components/pages/developers/settings/user/user-account/UserAccount";

export const routesDeveloper = [
  {
    path: `${devNavUrl}/test`,
    element: <AdminContainer />,
  },
  {
    path: `${devNavUrl}/${developerRole}`,
    element: <Dashboard />,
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
    element: <UserAccount />,
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/roles`,
    element: <Roles />,
  },
];
