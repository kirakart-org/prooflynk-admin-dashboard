import {
  BoxIcon,
  ChatIcon,
  DollarIcon,
  EyeIcon,
  GearIcon,
  GroupIcon,
  LayoutGridIcon,
  MailIcon,
  PageIcon,
  PieChartIcon,
  SparkIcon,
} from "@/icons";
import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    icon: <LayoutGridIcon className="size-6" />,
    key: "overview",
    path: "/overview",
  },
  {
    icon: <PieChartIcon className="size-6" />,
    key: "analytics",
    path: "/analytics",
  },
];

export const managementItems: NavItem[] = [
  {
    icon: <GroupIcon className="size-6" />,
    key: "users",
    path: "/users",
  },
  {
    icon: <BoxIcon className="size-6" />,
    key: "businesses",
    path: "/businesses",
  },
  {
    icon: <PageIcon className="size-6" />,
    key: "subscriptions",
    path: "/subscriptions",
  },
  {
    icon: <DollarIcon className="size-6" />,
    key: "payments",
    path: "/payments",
  },
];

export const engagementItems: NavItem[] = [
  {
    icon: <EyeIcon className="size-6" />,
    key: "pageViews",
    path: "/page-views",
  },
  {
    icon: <MailIcon className="size-6" />,
    key: "enquiries",
    path: "/enquiries",
  },
  {
    icon: <ChatIcon className="size-6" />,
    key: "customerFeedback",
    path: "/feedback",
  },
];

export const systemItems: NavItem[] = [
  {
    icon: <SparkIcon className="size-6" />,
    key: "aiCredits",
    path: "/ai-credits",
  },
  {
    icon: <GearIcon className="size-6" />,
    key: "adminSettings",
    path: "/admin-settings",
  },
];
