"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Layers,
  Users,
  Sparkles,
  BadgeCheck,
  ListChecks,
  Activity,
  Send,
  CircleCheckBig,
  Search,
  GraduationCap,
  UserPlus,
  Circle,
  CircleDot,
  Check,
  Compass,
  Target,
  TrendingUp,
} from "lucide-react";
import { ClayCard, ClayButton, Badge, cx } from "@/components/clay";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";
import {
  getProjectById,
  isMember,
  PROJECT_TEAMS,
  PROJECT_TASKS,
  PROJECT_ACTIVITY,
  type TaskStatus,
} from "@/lib/data";
import { ACCENT_BG, ACCENT_SOFT, STAGE_ACCENT } from "@/lib/accents";

const STATUS_STYLE: Record<TaskStatus, { badge: string; Icon: typeof Circle }> = {
  Hecho: { badge: "bg-mint/25 text-emerald-700", Icon: Check },
  "En progreso": { badge: "bg-sky/25 text-sky-800", Icon: CircleDot },
  "Por hacer": { badge: "bg-canvas text-muted", Icon: Circle },
};

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
}

export default function ProyectoDetallePage() {
  const params = useParams();
  const id = String(params.id);
  const project = getProjectById(id);

  if (!project) {
    return (
      <main className="mx-auto mt-8 max-w-3xl px-4 sm:px-6">
        <ClayCard className="flex flex-col items-center gap-4 p-12 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-canvas text-muted clay-inset">
            <Search className="size-8" strokeWidth={2.2} />
          </span>
          <h1 className="text-xl font-extrabold text-ink">
            Proyecto no encontrado
          </h1>
          <Link href="/explorar">
            <ClayButton variant="surface" icon={Compass}>
              Volver a explorar
            </ClayButton>
          </Link>
        </ClayCard>
      </main>
    );
  }

  const member = isMember(id);
  const team = PROJECT_TEAMS[id] ?? [];
  const stageAccent = STAGE_ACCENT[project.stage];

  return (
    <main className="mx-auto mt-8 max-w-6xl px-4 sm:px-8">
      {/* Back */}
      <div className="mb-5">
        <Link href={member ? "/dashboard" : "/explorar"}>
          <ClayButton variant="ghost" size="sm" icon={ArrowLeft}>
            {member ? "Volver al panel" : "Volver a explorar"}
          </ClayButton>
        </Link>
      </div>

      {/* Header */}
      <Reveal>
        <ClayCard className="relative overflow-hidden p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-violet/10" />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-5">
              <span
                className={cx(
                  "grid size-16 shrink-0 place-items-center rounded-clay clay-color-sm",
                  ACCENT_BG[project.accent],
                )}
              >
                <Layers className="size-8" strokeWidth={2.3} />
              </span>
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge className={ACCENT_SOFT[stageAccent]}>
                    {project.stage}
                  </Badge>
                  {member ? (
                    <Badge className="bg-mint/25 text-emerald-700">
                      <BadgeCheck className="size-3.5" strokeWidth={2.6} />
                      Eres parte del equipo
                    </Badge>
                  ) : (
                    project.matchScore != null && (
                      <Badge className="bg-violet/15 text-violet-deep">
                        <Sparkles className="size-3.5" strokeWidth={2.6} />
                        {project.matchScore}% de compatibilidad
                      </Badge>
                    )
                  )}
                </div>
                <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
                  {project.name}
                </h1>
                <p className="mt-2 text-lg font-semibold text-muted">
                  {project.tagline}
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-clay bg-canvas px-5 py-4 text-center clay-inset">
              <p className="flex items-center justify-center gap-1.5 text-2xl font-black text-ink">
                <Users className="size-6 text-violet" strokeWidth={2.4} />
                {project.members}/{project.teamSize}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-muted">
                en el equipo
              </p>
            </div>
          </div>

          <p className="mt-7 max-w-3xl text-[15px] leading-relaxed text-ink/80">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-muted">
              Stack
            </span>
            {project.stack.map((t) => (
              <Badge key={t} className="bg-canvas text-ink clay-inset">
                {t}
              </Badge>
            ))}
          </div>
        </ClayCard>
      </Reveal>

      {member ? (
        <MemberView id={id} project={project} team={team} />
      ) : (
        <ApplyView project={project} team={team} />
      )}
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Vista MIEMBRO — "en qué están trabajando"                          */
/* ------------------------------------------------------------------ */
function MemberView({
  id,
  project,
  team,
}: {
  id: string;
  project: import("@/lib/data").Project;
  team: { name: string; role: string; you?: boolean }[];
}) {
  const tasks = PROJECT_TASKS[id] ?? [];
  const activity = PROJECT_ACTIVITY[id] ?? [];
  const done = tasks.filter((t) => t.status === "Hecho").length;
  const inProgress = tasks.filter((t) => t.status === "En progreso").length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <div className="mt-10 space-y-10">
      {/* Quick stats row — aprovecha el ancho */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid gap-5 sm:grid-cols-3"
      >
        <motion.div variants={staggerItem}>
          <ClayCard className="p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-bold text-ink">
                <TrendingUp className="size-4 text-violet" strokeWidth={2.4} />
                Progreso
              </span>
              <span className="text-lg font-black text-violet">{progress}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-canvas clay-inset">
              <motion.div
                className="h-full rounded-full bg-violet"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </ClayCard>
        </motion.div>

        <motion.div variants={staggerItem}>
          <ClayCard className="flex items-center gap-4 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-clay-sm bg-mint text-ink clay-color-sm">
              <ListChecks className="size-6" strokeWidth={2.3} />
            </span>
            <div>
              <p className="text-2xl font-black leading-none text-ink">
                {done}/{tasks.length}
              </p>
              <p className="mt-1 text-xs font-semibold text-muted">
                tareas completadas
              </p>
            </div>
          </ClayCard>
        </motion.div>

        <motion.div variants={staggerItem}>
          <ClayCard className="flex items-center gap-4 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-clay-sm bg-sky text-ink clay-color-sm">
              <Activity className="size-6" strokeWidth={2.3} />
            </span>
            <div>
              <p className="text-2xl font-black leading-none text-ink">
                {inProgress}
              </p>
              <p className="mt-1 text-xs font-semibold text-muted">
                en progreso ahora
              </p>
            </div>
          </ClayCard>
        </motion.div>
      </motion.div>

      {/* Main grid */}
      <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-start">
        {/* Tareas */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-black text-ink">
              <ListChecks className="size-5 text-violet" strokeWidth={2.4} />
              En qué estamos trabajando
            </h2>
            <span className="text-sm font-bold text-muted">
              {tasks.length} tareas
            </span>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid gap-4 sm:grid-cols-2"
          >
            {tasks.map((task) => {
              const s = STATUS_STYLE[task.status];
              return (
                <motion.div key={task.title} variants={staggerItem}>
                  <ClayCard className="flex h-full items-start gap-4 p-5">
                    <span
                      className={cx(
                        "grid size-9 shrink-0 place-items-center rounded-full",
                        s.badge,
                      )}
                    >
                      <s.Icon className="size-4" strokeWidth={2.6} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cx(
                          "font-bold text-ink",
                          task.status === "Hecho" && "line-through opacity-60",
                        )}
                      >
                        {task.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {task.assignee}
                      </p>
                      <div className="mt-3">
                        <Badge className={s.badge}>{task.status}</Badge>
                      </div>
                    </div>
                  </ClayCard>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* Sidebar: equipo + actividad (sticky en desktop) */}
        <div className="space-y-6 lg:sticky lg:top-28">
          <TeamCard team={team} title="Equipo" rolesLeft={project.rolesNeeded} />

          <ClayCard className="p-6">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-black text-ink">
              <Activity className="size-5 text-violet" strokeWidth={2.4} />
              Actividad reciente
            </h2>
            <ul className="space-y-4">
              {activity.map((a, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1.5 grid size-2.5 shrink-0 place-items-center rounded-full bg-violet" />
                  <div>
                    <p className="text-sm leading-snug text-ink">{a.text}</p>
                    <p className="mt-0.5 text-xs text-muted">{a.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ClayCard>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Vista POSTULAR — "detalles para postular"                          */
/* ------------------------------------------------------------------ */
function ApplyView({
  project,
  team,
}: {
  project: import("@/lib/data").Project;
  team: { name: string; role: string; you?: boolean }[];
}) {
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState(false);

  function handleApply() {
    if (!selectedRole) {
      setError(true);
      return;
    }
    setApplied(true);
  }

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-start">
      {/* Left: roles + postulación */}
      <section>
        <div className="mb-5">
          <h2 className="flex items-center gap-2 text-xl font-black text-ink">
            <UserPlus className="size-5 text-violet" strokeWidth={2.4} />
            Postula a este proyecto
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Elige el rol en el que quieres aportar y envía tu postulación.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {applied ? (
            <motion.div
              key="applied"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <ClayCard className="p-8 text-center sm:p-12">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  className="mx-auto grid size-20 place-items-center rounded-full bg-mint text-ink clay-color"
                >
                  <CircleCheckBig className="size-10" strokeWidth={2.4} />
                </motion.span>
                <h3 className="mt-6 text-2xl font-black text-ink">
                  Postulación enviada
                </h3>
                <p className="mx-auto mt-2 max-w-md text-muted">
                  Postulaste como{" "}
                  <span className="font-bold text-ink">{selectedRole}</span> a{" "}
                  <span className="font-bold text-ink">{project.name}</span>.{" "}
                  {project.author} revisará tu perfil y te contactará.
                </p>
                <div className="mt-7 flex justify-center">
                  <Link href="/explorar">
                    <ClayButton variant="surface" icon={Compass}>
                      Seguir explorando
                    </ClayButton>
                  </Link>
                </div>
              </ClayCard>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0 }} className="space-y-6">
              <ClayCard className="p-7">
                <p className="mb-4 text-sm font-bold text-ink">
                  Roles disponibles
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.rolesNeeded.map((role) => {
                    const active = selectedRole === role;
                    return (
                      <button
                        key={role}
                        onClick={() => {
                          setSelectedRole(role);
                          setError(false);
                        }}
                        className={cx(
                          "flex w-full items-center gap-3 rounded-clay-sm px-4 py-3.5 text-left font-semibold transition",
                          active
                            ? "bg-violet text-white clay-color-sm"
                            : "bg-canvas text-ink clay-inset hover:text-violet-deep",
                        )}
                      >
                        <span
                          className={cx(
                            "grid size-6 shrink-0 place-items-center rounded-full border-2",
                            active
                              ? "border-white bg-white/20"
                              : "border-muted/40",
                          )}
                        >
                          {active && <Check className="size-3.5" strokeWidth={3} />}
                        </span>
                        {role}
                      </button>
                    );
                  })}
                </div>

                {error && (
                  <p className="mt-4 text-sm font-semibold text-blush">
                    Selecciona un rol para postular.
                  </p>
                )}

                <ClayButton
                  size="lg"
                  className="mt-6 w-full"
                  icon={Send}
                  onClick={handleApply}
                >
                  Enviar postulación
                </ClayButton>
              </ClayCard>

              {/* Lo que buscan — rellena el ancho con info útil */}
              <ClayCard className="p-7">
                <h3 className="mb-3 flex items-center gap-2 text-lg font-black text-ink">
                  <Target className="size-5 text-violet" strokeWidth={2.4} />
                  Lo que busca el equipo
                </h3>
                <p className="text-sm leading-relaxed text-ink/80">
                  {project.name} está en etapa de{" "}
                  <span className="font-bold text-ink">
                    {project.stage.toLowerCase()}
                  </span>{" "}
                  y busca sumar{" "}
                  <span className="font-bold text-ink">
                    {project.rolesNeeded.length}
                  </span>{" "}
                  {project.rolesNeeded.length === 1 ? "rol" : "roles"} para
                  avanzar. Se trabaja con {project.stack.join(", ")}.
                </p>
              </ClayCard>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Right sidebar (sticky en desktop): equipo + autor */}
      <div className="space-y-6 lg:sticky lg:top-28">
        <TeamCard team={team} title="Equipo actual" />

        <ClayCard className="p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-ink">
            <GraduationCap className="size-5 text-violet" strokeWidth={2.4} />
            Publicado por
          </h2>
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-clay-sm bg-violet text-white clay-color-sm">
              {initials(project.author)}
            </span>
            <div>
              <p className="font-extrabold text-ink">{project.author}</p>
              <p className="text-xs text-muted">{project.authorUniversity}</p>
            </div>
          </div>
        </ClayCard>
      </div>
    </div>
  );
}

/* Reusable team card */
function TeamCard({
  team,
  title,
  rolesLeft,
}: {
  team: { name: string; role: string; you?: boolean }[];
  title: string;
  rolesLeft?: string[];
}) {
  return (
    <ClayCard className="p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-black text-ink">
        <Users className="size-5 text-violet" strokeWidth={2.4} />
        {title}
      </h2>
      <ul className="space-y-4">
        {team.map((m) => (
          <li key={m.name} className="flex items-center gap-3">
            <span
              className={cx(
                "grid size-11 shrink-0 place-items-center rounded-clay-sm text-sm font-black clay-color-sm",
                m.you ? "bg-mint text-ink" : "bg-violet text-white",
              )}
            >
              {initials(m.name)}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-bold text-ink">
                {m.name}
                {m.you && (
                  <Badge className="bg-mint/25 text-emerald-700">Tú</Badge>
                )}
              </p>
              <p className="truncate text-xs text-muted">{m.role}</p>
            </div>
          </li>
        ))}
      </ul>

      {rolesLeft && rolesLeft.length > 0 && (
        <div className="mt-5 border-t border-canvas pt-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">
            Roles aún buscados
          </p>
          <div className="flex flex-wrap gap-1.5">
            {rolesLeft.map((r) => (
              <Badge key={r} className="bg-violet/15 text-violet-deep">
                {r}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </ClayCard>
  );
}
