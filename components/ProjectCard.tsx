"use client";

import Link from "next/link";
import { Users, Sparkles, ArrowUpRight, Layers } from "lucide-react";
import type { Project } from "@/lib/data";
import { ACCENT_BG, ACCENT_SOFT, STAGE_ACCENT } from "@/lib/accents";
import { ClayCard, Badge, cx } from "./clay";
import { staggerItem } from "./Reveal";

export function ProjectCard({
  project,
  showMatch = false,
}: {
  project: Project;
  showMatch?: boolean;
}) {
  const stageAccent = STAGE_ACCENT[project.stage];

  return (
    <Link
      href={`/proyecto/${project.id}`}
      className="block h-full rounded-clay focus:outline-none focus-visible:ring-4 focus-visible:ring-violet/30"
    >
      <ClayCard interactive variants={staggerItem} className="flex h-full flex-col gap-4 p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={cx(
                "grid size-12 shrink-0 place-items-center rounded-clay-sm clay-color-sm",
                ACCENT_BG[project.accent],
              )}
            >
              <Layers className="size-6" strokeWidth={2.3} />
            </span>
            <div>
              <h3 className="text-lg font-extrabold leading-tight text-ink">
                {project.name}
              </h3>
              <Badge className={ACCENT_SOFT[stageAccent]}>{project.stage}</Badge>
            </div>
          </div>

          {showMatch && project.matchScore != null && (
            <div className="flex flex-col items-center rounded-clay-sm bg-canvas px-3 py-1.5 clay-inset">
              <span className="flex items-center gap-1 text-sm font-extrabold text-violet-deep">
                <Sparkles className="size-3.5" strokeWidth={2.6} />
                {project.matchScore}%
              </span>
              <span className="text-[10px] font-semibold text-muted">match</span>
            </div>
          )}
        </div>

        <p className="text-sm font-medium leading-snug text-muted">
          {project.tagline}
        </p>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <Badge key={t} className="bg-canvas text-ink clay-inset">
              {t}
            </Badge>
          ))}
        </div>

        {/* Roles needed */}
        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-muted">
            Roles buscados
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.rolesNeeded.map((r) => (
              <Badge key={r} className={ACCENT_SOFT[project.accent]}>
                {r}
              </Badge>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-canvas pt-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">
              {project.author}
            </p>
            <p className="flex items-center gap-1 text-xs text-muted">
              <Users className="size-3.5" strokeWidth={2.3} />
              {project.members}/{project.teamSize} en el equipo
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-clay-sm bg-surface px-4 py-2 text-sm font-semibold text-ink clay-sm">
            Ver
            <ArrowUpRight className="size-4" strokeWidth={2.4} />
          </span>
        </div>
      </ClayCard>
    </Link>
  );
}
