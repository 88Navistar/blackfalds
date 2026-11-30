export interface NavItem {
  children?: NavItem[];
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Resources",
    href: "#",
    children: [
      {
        label: "Mural Sources",
        href: "/resources/mural-sources",
      },
      {
        label: "Indigenous Translations",
        href: "/resources/indigenous-translations",
      },
    ],
  },
];
