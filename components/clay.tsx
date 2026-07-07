"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { type LucideIcon } from "lucide-react";

/* Tiny className joiner to avoid extra deps. */
export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ */
/*  ClayCard — raised clay surface                                     */
/* ------------------------------------------------------------------ */
type ClayCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  interactive?: boolean;
  children?: React.ReactNode;
};

export function ClayCard({
  className,
  interactive = false,
  children,
  ...props
}: ClayCardProps) {
  return (
    <motion.div
      className={cx(
        "clay rounded-clay bg-surface",
        interactive && "cursor-pointer",
        className,
      )}
      whileHover={interactive ? { y: -5 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  ClayButton                                                         */
/* ------------------------------------------------------------------ */
type Variant = "primary" | "surface" | "mint" | "ghost";
type Size = "sm" | "md" | "lg";

const VARIANT: Record<Variant, string> = {
  primary: "bg-violet text-white clay-color",
  mint: "bg-mint text-ink clay-color",
  surface: "bg-surface text-ink clay",
  ghost: "bg-transparent text-ink hover:bg-surface/70",
};

const SIZE: Record<Size, string> = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-6 py-3 text-base gap-2",
  lg: "px-8 py-4 text-lg gap-2.5",
};

type ClayButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  children?: React.ReactNode;
};

export function ClayButton({
  className,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconRight: IconRight,
  children,
  ...props
}: ClayButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cx(
        "inline-flex items-center justify-center rounded-clay-sm font-semibold",
        "select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-violet/30",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        VARIANT[variant],
        SIZE[size],
        className,
      )}
      {...props}
    >
      {Icon ? <Icon className="size-[1.2em] shrink-0" strokeWidth={2.4} /> : null}
      {children}
      {IconRight ? (
        <IconRight className="size-[1.2em] shrink-0" strokeWidth={2.4} />
      ) : null}
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  Inputs — carved-in clay look                                       */
/* ------------------------------------------------------------------ */
export function ClayField({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

const fieldBase =
  "w-full rounded-clay-sm bg-canvas clay-inset px-4 py-3 text-ink " +
  "placeholder:text-muted/70 outline-none transition " +
  "focus:ring-4 focus:ring-violet/25";

export const ClayInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function ClayInput({ className, ...props }, ref) {
  return <input ref={ref} className={cx(fieldBase, className)} {...props} />;
});

export const ClayTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function ClayTextarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cx(fieldBase, "resize-none", className)}
      {...props}
    />
  );
});

export const ClaySelect = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(function ClaySelect({ className, children, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={cx(fieldBase, "appearance-none cursor-pointer", className)}
      {...props}
    >
      {children}
    </select>
  );
});

/* ------------------------------------------------------------------ */
/*  Badge / Chip                                                       */
/* ------------------------------------------------------------------ */
export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        className,
      )}
    >
      {children}
    </span>
  );
}
