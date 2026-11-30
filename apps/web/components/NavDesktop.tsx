"use client";

import { motion } from "motion/react";
import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import type { NavItem } from "@/lib/site-data";
import { navItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";

// Light text on the dark-green bar. The current page sits on a beige pill
// (ACTIVE_PILL) that slides between items as the route changes.
const ITEM =
  "relative z-10 inline-flex h-auto items-center rounded-full bg-transparent px-4 py-2 text-sm font-medium text-gold-50 transition-colors hover:bg-lime-800 hover:text-gold-50 focus:bg-lime-800 focus:text-gold-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-50 data-[active=true]:bg-transparent data-[state=open]:bg-lime-800 lg:px-5 lg:text-base";
const ITEM_ACTIVE =
  "text-lime-950 hover:bg-transparent hover:text-lime-950 focus:bg-transparent focus:text-lime-950 data-[active=true]:text-lime-950 data-[state=open]:bg-transparent";
const ACTIVE_PILL = "bg-gold-100 absolute inset-0 rounded-full shadow-sm";

function isActive(item: NavItem, pathname: string) {
  if (item.children) {
    return item.children.some((child) => pathname.startsWith(child.href));
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function NavDesktop({ pathname }: { pathname: string }) {
  return (
    <NavigationMenu aria-label="Main" viewport={false}>
      <NavigationMenuList className="gap-1 rounded-full bg-lime-900 p-1.5 shadow-sm dark:bg-lime-950">
        {navItems.map((item) => {
          const active = isActive(item, pathname);
          return (
            <NavigationMenuItem key={item.href}>
              {active ? (
                <motion.span
                  aria-hidden="true"
                  className={ACTIVE_PILL}
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              {item.children ? (
                <>
                  <NavigationMenuTrigger
                    className={cn(ITEM, active && ITEM_ACTIVE)}
                  >
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="min-w-56 space-y-1 p-1">
                      {item.children.map((child) => {
                        const current = pathname === child.href;
                        return (
                          <li key={child.href}>
                            <NavigationMenuLink
                              active={current}
                              asChild
                              className="hover:bg-gold-100 focus:bg-gold-100 data-[active=true]:text-gold-50 dark:hover:bg-gold-800 dark:focus:bg-gold-800 block rounded-md px-3 py-2 text-sm data-[active=true]:bg-lime-900"
                            >
                              <Link
                                aria-current={current ? "page" : undefined}
                                href={child.href}
                              >
                                {child.label}
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        );
                      })}
                    </ul>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink
                  active={active}
                  asChild
                  className={cn(ITEM, active && ITEM_ACTIVE)}
                >
                  <Link
                    aria-current={active ? "page" : undefined}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
