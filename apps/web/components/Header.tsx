"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { NavDesktop } from "@/components/NavDesktop";
import NavMobile from "@/components/NavMobile";
import { cn } from "@/lib/utils";

import { ModeToggle } from "./ModeToggle";

/** Past this, the bar slims down. */
const COMPACT_AFTER = 24;
/** Below this, the bar never hides. */
const HIDE_AFTER = 160;
/** How far to scroll in one direction before the bar hides or comes back. */
const DIRECTION_THRESHOLD = 12;

/**
 * Site header. Full height at the top of the page; it slides away while you
 * scroll down and comes back, slimmer, when you scroll up. With reduced motion
 * on, it stays put and only slims down.
 *
 * The page reserves the full height (pt-16 md:pt-24 in app/layout.tsx), so
 * nothing jumps when the bar changes size.
 */
export default function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Where the current scroll direction started.
  const anchor = useRef(0);

  // A reload can land mid-page, before any scroll event.
  useEffect(() => {
    const y = scrollY.get();
    anchor.current = y;
    setCompact(y > COMPACT_AFTER);
  }, [scrollY]);

  useMotionValueEvent(scrollY, "change", (y) => {
    setCompact(y > COMPACT_AFTER);
    if (y < HIDE_AFTER || reduceMotion) {
      setHidden(false);
      anchor.current = y;
      return;
    }
    const travelled = y - anchor.current;
    if (Math.abs(travelled) >= DIRECTION_THRESHOLD) {
      setHidden(travelled > 0);
      anchor.current = y;
    }
  });

  // Keyboard users tabbing into a hidden bar bring it back; so does a route change.
  useEffect(() => {
    if (pathname) {
      setHidden(false);
    }
  }, [pathname]);

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      className={cn(
        "bg-gold-200 dark:bg-gold-800 fixed inset-x-0 top-0 z-50 transition-shadow duration-300",
        compact && "shadow-md shadow-stone-900/10 dark:shadow-black/30"
      )}
      initial={false}
      onFocusCapture={() => setHidden(false)}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div
        className={cn(
          "mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 transition-[height] duration-300 motion-reduce:transition-none",
          compact ? "md:h-16" : "md:h-24"
        )}
      >
        <Link
          aria-label="Blackfalds & Area Historical Society, home"
          className="justify-self-start rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-900"
          href="/"
        >
          <Image
            alt=""
            className={cn(
              "h-12 w-auto transition-[height] duration-300 motion-reduce:transition-none",
              compact ? "md:h-12" : "md:h-20"
            )}
            height={430}
            priority
            sizes="96px"
            src="/logos/BAHS-logo.png"
            width={504}
          />
        </Link>

        {/* NavDesktop renders the <nav> landmark itself. */}
        <div className="hidden md:block">
          <NavDesktop pathname={pathname} />
        </div>

        {/* col-start-3: on phones the desktop menu is hidden and would free up the middle column. */}
        <div className="col-start-3 flex items-center gap-1 justify-self-end">
          <div className="hidden md:block">
            <ModeToggle />
          </div>
          <div className="md:hidden">
            <NavMobile />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
