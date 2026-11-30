"use client";
import { AnimatePresence, motion } from "framer-motion";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { navItems } from "@/lib/site-data";

const Link = ({
  href,
  children,
  ...props
}: {
  href: string;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<typeof NavigationMenuLink>) => {
  const pathname = usePathname();
  const isActive = href === pathname;

  return (
    <NextLink href={href} legacyBehavior passHref>
      <NavigationMenuLink
        {...props}
        className={`${navigationMenuTriggerStyle()} ${
          isActive ? "bg-pacific-7 text-slate-50" : ""
        }`}
      >
        {children}
      </NavigationMenuLink>
    </NextLink>
  );
};

export function NavDesktop({ pathname }: { pathname: string }) {
  return (
    <NavigationMenu
      aria-label="Main navigation"
      className="rounded-lg bg-lime-900 px-12 py-6 lg:px-28"
      viewport={false}
    >
      <NavigationMenuList>
        {navItems.map((item) => (
          <NavigationMenuItem
            className="relative rounded-md text-lg font-medium transition-colors duration-200 ease-in-out"
            key={item.href}
          >
            {item.children ? (
              <>
                <NavigationMenuTrigger className="data-[state=open]:bg-pacific-7">
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="bg-popover min-w-[150px] space-y-1 rounded-md p-1.5">
                    {item.children.map((child) => (
                      <li className="w-full" key={child.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            className="hover:bg-pacific-7 block w-full rounded-md px-3 py-2 text-sm hover:text-slate-50"
                            href={child.href}
                          >
                            {child.label}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <>
                <AnimatePresence>
                  {pathname === item.href && (
                    <motion.div
                      animate={{ opacity: 1 }}
                      className="bg-pacific-7 absolute inset-0 -z-10 rounded-md"
                      exit={{ opacity: 0 }}
                      initial={{ opacity: 0 }}
                      layoutId="highlight"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </AnimatePresence>
                <NavigationMenuLink asChild>
                  <Link
                    aria-current={pathname === item.href ? "page" : undefined}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
