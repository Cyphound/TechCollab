"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Compass,
  PlusCircle,
  User,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "./Logo";
import { cx } from "./clay";

const LINKS = [
  { href: "/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/explorar", label: "Explorar", icon: Compass },
  { href: "/publicar", label: "Publicar idea", icon: PlusCircle },
  { href: "/perfil", label: "Perfil", icon: User },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-clay bg-surface/85 px-4 py-3 backdrop-blur-md clay sm:px-6">
        <Logo href="/dashboard" />

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cx(
                  "relative flex items-center gap-2 rounded-clay-sm px-4 py-2 text-sm font-semibold transition",
                  active ? "text-white" : "text-muted hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-clay-sm bg-violet clay-color-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="size-4" strokeWidth={2.4} />
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
          className="grid size-11 place-items-center rounded-clay-sm bg-surface text-ink clay-sm md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-3 max-w-6xl overflow-hidden rounded-clay bg-surface p-2 clay md:hidden"
          >
            {LINKS.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cx(
                    "flex items-center gap-3 rounded-clay-sm px-4 py-3 text-sm font-semibold",
                    active ? "bg-violet text-white clay-color-sm" : "text-ink",
                  )}
                >
                  <Icon className="size-4" strokeWidth={2.4} />
                  {label}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
