export interface NavItem {
  children?: NavItem[];
  href: string;
  label: string;
}

// No "Home" item: the logo in the header links home. Contact sits last, at the
// far right of the menu.
export const navItems: NavItem[] = [
  {
    label: "About",
    href: "/about",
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
  {
    label: "Contact",
    href: "/contact",
  },
];
