import { adminRole, devNavUrl } from "@/components/helpers/functions-general";
import ProtectedRouteUsersAccount from "@/components/pages/access/ProtectedRouteUsersAccount";
import Announcement from "@/components/pages/developers/announcement/Announcement";
import ChatBot from "@/components/pages/developers/chatbot/ChatBot";
import Dashboard from "@/components/pages/developers/dashboard/Dashboard";
import Feedback from "@/components/pages/developers/feedback/Feedback";
import Notifications from "@/components/pages/developers/settings/notifications/Notifications";
import UserAccount from "@/components/pages/developers/settings/user/user-account/UserAccount";

export const routesAdmin = [
  {
    path: `${devNavUrl}/${adminRole}`,
    element: (
      <ProtectedRouteUsersAccount>
        <Dashboard />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${adminRole}/dashboard`,
    element: (
      <ProtectedRouteUsersAccount>
        <Dashboard />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${adminRole}/chatbot`,
    element: (
      <ProtectedRouteUsersAccount>
        <ChatBot />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${adminRole}/feedback`,
    element: (
      <ProtectedRouteUsersAccount>
        <Feedback />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${adminRole}/announcement`,
    element: (
      <ProtectedRouteUsersAccount>
        <Announcement />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${adminRole}/settings/notifications`,
    element: (
      <ProtectedRouteUsersAccount>
        <Notifications />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${adminRole}/settings/users`,
    element: (
      <ProtectedRouteUsersAccount>
        <UserAccount />
      </ProtectedRouteUsersAccount>
    ),
  },
];
