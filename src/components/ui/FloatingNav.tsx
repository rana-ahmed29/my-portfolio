"use client";
import { useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: { name: string; link: string }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const previous = scrollYProgress.getPrevious() ?? 0;
      const direction = current - previous;
      if (current < 0.05) setVisible(true);
      else setVisible(direction < 0);
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-4 z-500 mx-auto flex w-fit max-w-[calc(100vw-1.5rem)] items-center justify-center gap-4 rounded-2xl border border-white/10 bg-black-200 px-5 py-3 backdrop-blur-md md:top-6 md:max-w-none md:gap-8 md:px-8 md:py-5",
          className,
        )}
      >
        {/* Name + divider: hidden on mobile, visible from md up */}
        <Link
          href="#"
          className="hidden text-lg font-bold text-purple md:block"
        >
          Rana Ahmed
        </Link>

        <span className="hidden h-5 w-px bg-white/20 md:block" />

        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.link}
            className="text-sm font-medium whitespace-nowrap text-white transition hover:text-purple md:text-base"
          >
            {item.name}
          </Link>
        ))}
      </motion.nav>
    </AnimatePresence>
  );
};
