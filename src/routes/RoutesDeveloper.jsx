import {
  developerRole,
  devNavUrl,
} from "@/components/helpers/functions-general";
import ProtectedRouteUsersAccount from "@/components/pages/access/ProtectedRouteUsersAccount";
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
    element: (
      <ProtectedRouteUsersAccount>
        <Dashboard />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${developerRole}/dashboard`,
    element: (
      <ProtectedRouteUsersAccount>
        <Dashboard />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${developerRole}/chatbot`,
    element: (
      <ProtectedRouteUsersAccount>
        <ChatBot />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${developerRole}/feedback`,
    element: (
      <ProtectedRouteUsersAccount>
        <Feedback />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${developerRole}/announcement`,
    element: (
      <ProtectedRouteUsersAccount>
        <Announcement />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/notifications`,
    element: (
      <ProtectedRouteUsersAccount>
        <Notifications />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/users`,
    element: (
      <ProtectedRouteUsersAccount>
        <UserAccount />
      </ProtectedRouteUsersAccount>
    ),
  },
  {
    path: `${devNavUrl}/${developerRole}/settings/roles`,
    element: (
      <ProtectedRouteUsersAccount>
        <Roles />
      </ProtectedRouteUsersAccount>
    ),
  },
];
