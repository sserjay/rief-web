export type NavigationLink = {
  label: string;
  href: string;
};

export type FooterGroup = {
  label: string;
  items: NavigationLink[];
};

export const FOOTER_DATA: FooterGroup[] = [
  {
    label: "Platform",
    items: [
      { label: "Overview", href: "/#overview" },
      { label: "Features", href: "/#features" },
      { label: "Process", href: "/#process" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "FAQ", href: "/faq" },
      { label: "Help Centre", href: "/help" },
      { label: "Contact Support", href: "/contact" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
