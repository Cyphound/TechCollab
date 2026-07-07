"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  GraduationCap,
  Pencil,
  Sparkles,
  FolderKanban,
  Trophy,
  BadgeCheck,
  Layers,
  Settings,
} from "lucide-react";
import { ClayCard, ClayButton, Badge, cx } from "@/components/clay";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";
import { CURRENT_USER } from "@/lib/data";
import { ACCENT_BG, ACCENT_SOFT } from "@/lib/accents";

const u = CURRENT_USER;

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
}

export default function PerfilPage() {
  return (
    <main className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        {/* Profile header */}
        <Reveal>
          <ClayCard className="relative overflow-hidden p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-violet/10" />
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid size-24 shrink-0 place-items-center rounded-clay bg-violet text-3xl font-black text-white clay-color">
                {initials(u.name)}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-black tracking-tight text-ink">
                    {u.name}
                  </h1>
                  <BadgeCheck className="size-6 text-violet" strokeWidth={2.4} />
                </div>
                <p className="mt-1 font-semibold text-muted">{u.headline}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge className="bg-canvas text-ink clay-inset">
                    <GraduationCap className="size-3.5" strokeWidth={2.4} />
                    {u.university}
                  </Badge>
                  <Badge className="bg-canvas text-ink clay-inset">
                    <MapPin className="size-3.5" strokeWidth={2.4} />
                    {u.location}
                  </Badge>
                  <Badge className="bg-violet/15 text-violet-deep">
                    {u.userType}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2 sm:flex-col">
                <ClayButton size="sm" icon={Pencil}>
                  Editar perfil
                </ClayButton>
                <ClayButton size="sm" variant="surface" icon={Settings}>
                  Ajustes
                </ClayButton>
              </div>
            </div>

            <p className="mt-6 max-w-2xl leading-relaxed text-ink/80">
              {u.bio}
            </p>
          </ClayCard>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Left column */}
          <div className="space-y-8">
            {/* Active projects */}
            <section>
              <Reveal className="mb-5">
                <h2 className="flex items-center gap-2 text-xl font-black text-ink">
                  <FolderKanban className="size-5 text-violet" strokeWidth={2.4} />
                  Proyectos en los que participa
                </h2>
              </Reveal>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid gap-5 sm:grid-cols-2"
              >
                {u.activeProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </motion.div>
            </section>

            {/* Portfolio / completed */}
            <section>
              <Reveal className="mb-5">
                <h2 className="flex items-center gap-2 text-xl font-black text-ink">
                  <Trophy className="size-5 text-violet" strokeWidth={2.4} />
                  Proyectos completados
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Tu portafolio de colaboraciones finalizadas.
                </p>
              </Reveal>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {u.completedProjects.map((p) => (
                  <motion.div key={p.name} variants={staggerItem}>
                    <ClayCard interactive className="flex items-center gap-4 p-5">
                      <span
                        className={cx(
                          "grid size-12 shrink-0 place-items-center rounded-clay-sm clay-color-sm",
                          ACCENT_BG[p.accent],
                        )}
                      >
                        <Layers className="size-6" strokeWidth={2.3} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-extrabold text-ink">{p.name}</p>
                        <p className="text-sm text-muted">
                          {p.role} · {p.year}
                        </p>
                      </div>
                      <div className="hidden flex-wrap justify-end gap-1.5 sm:flex">
                        {p.stack.map((t) => (
                          <Badge key={t} className="bg-canvas text-ink clay-inset">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </ClayCard>
                  </motion.div>
                ))}
              </motion.div>
            </section>
          </div>

          {/* Right column */}
          <div className="space-y-8">
            {/* Skills */}
            <Reveal>
              <ClayCard className="p-6">
                <h2 className="mb-5 flex items-center gap-2 text-lg font-black text-ink">
                  <Sparkles className="size-5 text-violet" strokeWidth={2.4} />
                  Stack de habilidades
                </h2>
                <div className="space-y-4">
                  {u.skills.map((skill, i) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-bold text-ink">{skill.name}</span>
                        <span className="font-semibold text-muted">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-canvas clay-inset">
                        <motion.div
                          className="h-full rounded-full bg-violet"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.9,
                            delay: 0.1 * i,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </ClayCard>
            </Reveal>

            {/* Preferred roles */}
            <Reveal>
              <ClayCard className="p-6">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-ink">
                  <BadgeCheck className="size-5 text-violet" strokeWidth={2.4} />
                  Roles preferidos
                </h2>
                <div className="flex flex-wrap gap-2">
                  {u.preferredRoles.map((r) => (
                    <Badge
                      key={r}
                      className={cx("px-4 py-2 text-sm", ACCENT_SOFT.violet)}
                    >
                      {r}
                    </Badge>
                  ))}
                </div>
              </ClayCard>
            </Reveal>

            {/* Mini stats */}
            <Reveal>
              <ClayCard className="grid grid-cols-3 gap-3 p-6 text-center">
                {[
                  { v: u.activeProjects.length, l: "Activos" },
                  { v: u.completedProjects.length, l: "Completados" },
                  { v: u.skills.length, l: "Skills" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="text-2xl font-black text-violet">{s.v}</p>
                    <p className="text-xs font-semibold text-muted">{s.l}</p>
                  </div>
                ))}
              </ClayCard>
            </Reveal>
          </div>
        </div>
    </main>
  );
}
