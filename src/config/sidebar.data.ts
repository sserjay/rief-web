import {
  BriefcaseBusiness,
  FileText,
  CalendarDays,
  Users,
  Home,
  type LucideIcon,
} from "lucide-react";

export type NavigationLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const SIDEBAR_DATA: NavigationLink[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    label: "Services",
    href: "/services",
    icon: BriefcaseBusiness,
  },
  {
    label: "Inquiries",
    href: "/inquiries",
    icon: FileText,
  },
  {
    label: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    label: "Bookings",
    href: "/bookings",
    icon: CalendarDays,
  },
] as const;
