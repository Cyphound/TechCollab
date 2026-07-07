"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  PlusCircle,
  Compass,
  Sparkles,
  FolderKanban,
  Users,
  Bell,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { ClayCard, ClayButton, Badge, cx } from "@/components/clay";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";
import {
  CURRENT_USER,
  MY_ACTIVE_PROJECTS,
  RECOMMENDED_PROJECTS,
} from "@/lib/data";
import { ACCENT_BG } from "@/lib/accents";

const STATS = [
  { label: "Proyectos activos", value: "2", icon: FolderKanban, accent: "violet" as const },
  { label: "Invitaciones", value: "3", icon: Bell, accent: "peach" as const },
  { label: "Match promedio", value: "88%", icon: TrendingUp, accent: "mint" as const },
  { label: "Colaboradores", value: "9", icon: Users, accent: "sky" as const },
];

export default function DashboardPage() {
  return (
    <main className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-semibold text-muted">Hola de nuevo,</p>
            <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              {CURRENT_USER.name.split(" ")[0]}
            </h1>
            <p className="mt-1 text-muted">
              Tienes 3 nuevas recomendaciones de equipo hoy.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/publicar">
              <ClayButton icon={PlusCircle}>Publicar idea</ClayButton>
            </Link>
            <Link href="/explorar">
              <ClayButton variant="surface" icon={Compass}>
                Explorar
              </ClayButton>
            </Link>
          </div>
        </Reveal>

        {/* Stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <motion.div key={s.label} variants={staggerItem}>
              <ClayCard className="flex items-center gap-4 p-5">
                <span
                  className={cx(
                    "grid size-12 shrink-0 place-items-center rounded-clay-sm clay-color-sm",
                    ACCENT_BG[s.accent],
                  )}
                >
                  <s.icon className="size-6" strokeWidth={2.3} />
                </span>
                <div>
                  <p className="text-2xl font-black leading-none text-ink">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-muted">
                    {s.label}
                  </p>
                </div>
              </ClayCard>
            </motion.div>
          ))}
        </motion.div>

        {/* My active projects */}
        <section className="mt-12">
          <Reveal className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-black text-ink">
              <FolderKanban className="size-5 text-violet" strokeWidth={2.4} />
              Mis proyectos activos
            </h2>
            <Link
              href="/perfil"
              className="flex items-center gap-1 text-sm font-bold text-violet hover:text-violet-deep"
            >
              Ver todos
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-5 md:grid-cols-2"
          >
            {MY_ACTIVE_PROJECTS.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </motion.div>
        </section>

        {/* Recommended by matchmaking */}
        <section className="mt-12">
          <Reveal className="mb-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-black text-ink">
                <Sparkles className="size-5 text-violet" strokeWidth={2.4} />
                Recomendados para ti
              </h2>
              <Badge className="bg-surface text-violet-deep clay-sm">
                Algoritmo de matchmaking
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted">
              Proyectos que encajan con tu stack y roles preferidos.
            </p>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {RECOMMENDED_PROJECTS.slice(0, 3).map((p) => (
              <ProjectCard key={p.id} project={p} showMatch />
            ))}
          </motion.div>
        </section>
    </main>
  );
}
