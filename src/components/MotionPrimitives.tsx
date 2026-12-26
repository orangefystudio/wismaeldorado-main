import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

export const HOTEL_EASE = [0.22, 1, 0.36, 1] as const;

interface FadeInViewProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
}

/**
 * Smooth scroll-triggered reveal animation tailored for hospitality sections.
 */
export const FadeInView = ({
  children,
  delay = 0,
  direction = "up",
  distance = 28,
  duration = 0.65,
  className,
  ...props
}: FadeInViewProps) => {
  const offset = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: HOTEL_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  staggerDelay?: number;
}

export const StaggerGrid = ({
  children,
  staggerDelay = 0.08,
  className,
  ...props
}: StaggerGridProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({
  children,
  className,
  ...props
}: HTMLMotionProps<"div">) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: HOTEL_EASE },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

/**
 * Clean editorial hotel section header with eyebrow, serif/sans title, and subtle divider.
 */
export const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) => {
  const isCenter = align === "center";
  return (
    <FadeInView
      className={
        isCenter ? "text-center max-w-2xl mx-auto mb-12" : "max-w-2xl mb-10"
      }
    >
      <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
        {eyebrow}
      </span>
      <h2 className="text-3xl md:text-4xl font-heading font-semibold tracking-tight text-foreground mb-4">
        {title}
      </h2>
      <div
        className={`h-0.5 w-14 bg-accent rounded-full mb-4 ${
          isCenter ? "mx-auto" : ""
        }`}
      />
      {description && (
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </FadeInView>
  );
};
