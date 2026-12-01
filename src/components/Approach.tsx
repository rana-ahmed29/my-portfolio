"use client";
import React from "react";
import { AnimatePresence, motion } from "motion/react";

import { CanvasRevealEffect } from "./ui/CanvasRevealEffect";

// Stops a WebGL failure from crashing the whole page.
// If the canvas fails, it shows a plain colored background instead.
class CanvasBoundary extends React.Component<
  { children: React.ReactNode; fallbackClassName?: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Canvas failed:", error);
  }

  render() {
    if (this.state.failed) {
      return (
        <div
          className={`h-full w-full rounded-3xl ${this.props.fallbackClassName ?? ""}`}
        />
      );
    }
    return this.props.children;
  }
}

// Light background for touch devices: no WebGL, just CSS.
const LightBackground = ({ className }: { className?: string }) => (
  <div
    className={`h-full w-full rounded-3xl ${className ?? ""}`}
    style={{
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.35) 1.5px, transparent 1.5px)",
      backgroundSize: "16px 16px",
    }}
  />
);

// true only on devices with a real mouse (desktop/laptop)
const subscribeHover = (callback: () => void) => {
  const mq = window.matchMedia("(hover: hover)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};
const getHover = () => window.matchMedia("(hover: hover)").matches;
const getServerHover = () => false;

const useCanHover = () =>
  React.useSyncExternalStore(subscribeHover, getHover, getServerHover);

const Approach = () => {
  return (
    <section className="w-full py-10 md:py-20">
      <h1 className="heading">
        My <span className="text-purple">approach</span>
      </h1>
      <div className="my-10 flex w-full flex-col items-center justify-center gap-4 md:my-20 lg:flex-row">
        <Card
          title="Planning & Strategy"
          icon={<AceternityIcon order="Phase 1" />}
          des="We'll define your website's goals, audience and key features together, then agree on the structure, navigation and content before any code is written."
          fallbackClassName="bg-emerald-900"
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            containerClassName="bg-emerald-900 rounded-3xl overflow-hidden"
          />
        </Card>
        <Card
          title="Design & Development"
          icon={<AceternityIcon order="Phase 2" />}
          des="I turn the plan into a clean, responsive interface with React, Next.js or WordPress, and I keep you updated at every step."
          fallbackClassName="bg-pink-900"
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-pink-900 rounded-3xl overflow-hidden"
            colors={[
              [255, 166, 158],
              [221, 255, 247],
            ]}
            dotSize={2}
          />
        </Card>
        <Card
          title="Testing & Launch"
          icon={<AceternityIcon order="Phase 3" />}
          des="I test on all screen sizes, fix details, then launch your site and make sure you can manage it easily afterwards."
          fallbackClassName="bg-sky-600"
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-sky-600 rounded-3xl overflow-hidden"
            colors={[[125, 211, 252]]}
          />
        </Card>
      </div>
    </section>
  );
};

export default Approach;

const Card = ({
  title,
  icon,
  children,
  des,
  fallbackClassName,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  des: string;
  fallbackClassName?: string;
}) => {
  const [hovered, setHovered] = React.useState(false);
  const canHover = useCanHover();
  const ref = React.useRef<HTMLDivElement>(null);

  // Touch devices: the card in the middle of the screen opens
  // automatically while scrolling, and the others close.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || canHover) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHovered(entry.isIntersecting),
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [canHover]);

  return (
    <div
      ref={ref}
      data-active={hovered}
      onMouseEnter={() => canHover && setHovered(true)}
      onMouseLeave={() => canHover && setHovered(false)}
      className="group/canvas-card relative mx-auto flex min-h-[24rem] w-full max-w-sm items-center justify-center rounded-3xl border border-white/20 p-6 lg:h-140"
      style={{ background: "rgb(4,7,29)" }}
    >
      <Icon className="absolute -top-3 -left-3 h-10 w-10 text-white opacity-30" />
      <Icon className="absolute -bottom-3 -left-3 h-10 w-10 text-white opacity-30" />
      <Icon className="absolute -top-3 -right-3 h-10 w-10 text-white opacity-30" />
      <Icon className="absolute -right-3 -bottom-3 h-10 w-10 text-white opacity-30" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 h-full w-full"
          >
            {canHover ? (
              <CanvasBoundary fallbackClassName={fallbackClassName}>
                {children}
              </CanvasBoundary>
            ) : (
              <LightBackground className={fallbackClassName} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 px-10">
        <div className="absolute top-1/2 left-1/2 mx-auto flex min-w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center transition duration-200 group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 group-data-[active=true]/canvas-card:-translate-y-4 group-data-[active=true]/canvas-card:opacity-0">
          {icon}
        </div>
        <h2 className="relative z-10 mt-4 text-center text-3xl font-bold text-white opacity-0 transition duration-200 group-hover/canvas-card:-translate-y-2 group-hover/canvas-card:opacity-100 group-data-[active=true]/canvas-card:-translate-y-2 group-data-[active=true]/canvas-card:opacity-100">
          {title}
        </h2>
        <p
          className="relative z-10 mt-4 text-center text-sm opacity-0 transition duration-200 group-hover/canvas-card:-translate-y-2 group-hover/canvas-card:opacity-100 group-data-[active=true]/canvas-card:-translate-y-2 group-data-[active=true]/canvas-card:opacity-100"
          style={{ color: "#E4ECFF" }}
        >
          {des}
        </p>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div>
      <button className="relative inline-flex overflow-hidden rounded-full p-px">
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-5 py-2 text-2xl font-bold text-purple backdrop-blur-3xl">
          {order}
        </span>
      </button>
    </div>
  );
};

export const Icon = ({ className, ...rest }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
