import {
  devBaseImgUrl,
  devNavUrl,
} from "@/components/helpers/functions-general";
import React, { useState } from "react";
import {
  FiGrid,
  FiMessageSquare,
  FiBell,
  FiSettings,
  FiLogOut,
  FiChevronDown,
  FiSliders,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { HiOutlineTicket } from "react-icons/hi";

const NAV_ITEMS = [
  {
    id: "dashboard",
    path: `${devNavUrl}/dashboard`,
    label: "Dashboard",
    icon: FiGrid,
  },
  {
    id: "feedback",
    path: `${devNavUrl}/feedback`,
    label: "Feedback/Tickets",
    icon: HiOutlineTicket,
  },
  {
    id: "chatbot",
    path: `${devNavUrl}/chabot`,
    label: "Chatbot Management",
    icon: FiSliders,
  },
  {
    id: "announcements",
    path: `${devNavUrl}/announcement`,
    label: "Announcements",
    icon: FiBell,
  },
  {
    id: "settings",
    label: "Settings",
    icon: FiSettings,
    children: [
      { id: "settings-users", path: `${devNavUrl}/users`, label: "Users" },
      { id: "settings-roles", path: `${devNavUrl}/roles`, label: "Roles" },
      {
        id: "settings-notifications",
        path: `${devNavUrl}/notifications`,
        label: "Notifications",
      },
    ],
  },
];
