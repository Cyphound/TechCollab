"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Compass, X, SearchX } from "lucide-react";
import {
  ClayCard,
  ClayInput,
  ClaySelect,
  ClayButton,
  Badge,
  cx,
} from "@/components/clay";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal, staggerContainer } from "@/components/Reveal";
import {
  PROJECTS,
  ALL_TECHS,
  ALL_ROLES,
  STAGES,
  type Stage,
} from "@/lib/data";

export default function ExplorarPage() {
  const [query, setQuery] = useState("");
  const [tech, setTech] = useState("");
  const [role, setRole] = useState("");
  const [stage, setStage] = useState<Stage | "">("");

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q);
      const matchesTech = !tech || p.stack.includes(tech);
      const matchesRole = !role || p.rolesNeeded.includes(role);
      const matchesStage = !stage || p.stage === stage;
      return matchesQuery && matchesTech && matchesRole && matchesStage;
    });
  }, [query, tech, role, stage]);

  const hasFilters = tech || role || stage || query;

  function clearAll() {
    setQuery("");
    setTech("");
    setRole("");
    setStage("");
  }

  return (
    <main className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <Reveal className="mb-6">
          <Badge className="bg-surface text-violet-deep clay-sm mb-3">
            <Compass className="size-3.5" strokeWidth={2.6} />
            Explorar
          </Badge>
          <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Descubre proyectos
          </h1>
          <p className="mt-1.5 text-muted">
            Filtra por tecnología, rol o etapa y encuentra donde sumar.
          </p>
        </Reveal>

        {/* Filters */}
        <Reveal>
          <ClayCard className="p-5">
            <div className="flex flex-col gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                <ClayInput
                  placeholder="Buscar por nombre o descripción..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-11"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <ClaySelect
                  value={tech}
                  onChange={(e) => setTech(e.target.value)}
                  aria-label="Filtrar por tecnología"
                >
                  <option value="">Todas las tecnologías</option>
                  {ALL_TECHS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </ClaySelect>

                <ClaySelect
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  aria-label="Filtrar por rol buscado"
                >
                  <option value="">Todos los roles buscados</option>
                  {ALL_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </ClaySelect>
              </div>

              {/* Stage segmented */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 flex items-center gap-1.5 text-sm font-semibold text-muted">
                  <SlidersHorizontal className="size-4" strokeWidth={2.4} />
                  Etapa:
                </span>
                {(["", ...STAGES] as (Stage | "")[]).map((s) => (
                  <button
                    key={s || "todas"}
                    onClick={() => setStage(s)}
                    className={cx(
                      "rounded-full px-4 py-1.5 text-sm font-bold transition",
                      stage === s
                        ? "bg-violet text-white clay-color-sm"
                        : "bg-canvas text-muted clay-inset hover:text-ink",
                    )}
                  >
                    {s || "Todas"}
                  </button>
                ))}

                {hasFilters && (
                  <button
                    onClick={clearAll}
                    className="ml-auto flex items-center gap-1 text-sm font-bold text-blush hover:opacity-80"
                  >
                    <X className="size-4" strokeWidth={2.6} />
                    Limpiar
                  </button>
                )}
              </div>
            </div>
          </ClayCard>
        </Reveal>

        {/* Results count */}
        <div className="mb-5 mt-6 flex items-center justify-between">
          <p className="text-sm font-semibold text-muted">
            {filtered.length}{" "}
            {filtered.length === 1 ? "proyecto encontrado" : "proyectos encontrados"}
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.div
            key={`${query}-${tech}-${role}-${stage}`}
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} showMatch />
            ))}
          </motion.div>
        ) : (
          <ClayCard className="flex flex-col items-center gap-4 p-12 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-canvas text-muted clay-inset">
              <SearchX className="size-8" strokeWidth={2.2} />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-ink">
                Sin resultados
              </h3>
              <p className="mt-1 text-sm text-muted">
                No hay proyectos con esos filtros. Prueba con otros criterios.
              </p>
            </div>
            <ClayButton variant="surface" size="sm" onClick={clearAll}>
              Limpiar filtros
            </ClayButton>
          </ClayCard>
        )}
    </main>
  );
}
