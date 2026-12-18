export type NavigationLink = {
  label: string;
  href: string;
};

export const SITE_HEADER_DATA: NavigationLink[] = [
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "Process",
    href: "#process",
  },
  {
    label: "Pricing",
    href: "#pricing",
  },
  {
    label: "FAQ",
    href: "#faq",
  },
] as const;
