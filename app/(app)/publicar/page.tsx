"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  Check,
  Plus,
  Layers,
  CircleCheckBig,
  Compass,
  LayoutDashboard,
} from "lucide-react";
import {
  ClayCard,
  ClayButton,
  ClayInput,
  ClayTextarea,
  ClayField,
  Badge,
  cx,
} from "@/components/clay";
import { Reveal } from "@/components/Reveal";
import { ALL_TECHS, ALL_ROLES, STAGES, type Stage } from "@/lib/data";
import { STAGE_ACCENT, ACCENT_SOFT } from "@/lib/accents";

export default function PublicarPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [stack, setStack] = useState<string[]>([]);
  const [stage, setStage] = useState<Stage>("Idea");
  const [roles, setRoles] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  function toggle(list: string[], setList: (v: string[]) => void, item: string) {
    setList(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item],
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, boolean> = {};
    if (!name.trim()) next.name = true;
    if (description.trim().length < 20) next.description = true;
    if (stack.length === 0) next.stack = true;
    if (roles.length === 0) next.roles = true;
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <main className="mx-auto mt-8 max-w-3xl px-4 sm:px-6">
        <AnimatePresence mode="wait">
          {submitted ? (
            /* ---- Success state ---- */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <ClayCard className="p-10 text-center">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  className="mx-auto grid size-20 place-items-center rounded-full bg-mint text-ink clay-color"
                >
                  <CircleCheckBig className="size-10" strokeWidth={2.4} />
                </motion.span>
                <h1 className="mt-6 text-3xl font-black tracking-tight text-ink">
                  Tu idea fue publicada
                </h1>
                <p className="mx-auto mt-2 max-w-md text-muted">
                  <span className="font-bold text-ink">{name}</span> ya esta
                  visible para la comunidad. El matchmaking empezará a sugerir
                  colaboradores compatibles.
                </p>

                <div className="mx-auto mt-6 max-w-sm rounded-clay bg-canvas p-5 text-left clay-inset">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge className={ACCENT_SOFT[STAGE_ACCENT[stage]]}>
                      {stage}
                    </Badge>
                    {stack.map((t) => (
                      <Badge key={t} className="bg-surface text-ink clay-sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wide text-muted">
                    Roles buscados
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {roles.map((r) => (
                      <Badge key={r} className="bg-violet/15 text-violet-deep">
                        {r}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link href="/explorar">
                    <ClayButton icon={Compass}>Explorar proyectos</ClayButton>
                  </Link>
                  <Link href="/dashboard">
                    <ClayButton variant="surface" icon={LayoutDashboard}>
                      Ir al panel
                    </ClayButton>
                  </Link>
                </div>
              </ClayCard>
            </motion.div>
          ) : (
            /* ---- Form ---- */
            <motion.div key="form" exit={{ opacity: 0 }}>
              <Reveal className="mb-8">
                <Badge className="bg-surface text-violet-deep clay-sm mb-3">
                  <Rocket className="size-3.5" strokeWidth={2.6} />
                  Nueva idea
                </Badge>
                <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
                  Publica tu proyecto
                </h1>
                <p className="mt-1.5 text-muted">
                  Cuéntanos tu idea y qué necesitas. Así el algoritmo encuentra a
                  las personas indicadas.
                </p>
              </Reveal>

              <form onSubmit={handleSubmit} noValidate>
                <ClayCard className="space-y-7 p-6 sm:p-8">
                  {/* Nombre */}
                  <ClayField label="Nombre del proyecto" htmlFor="pname">
                    <ClayInput
                      id="pname"
                      placeholder="Ej: AgendaMedica CL"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((x) => ({ ...x, name: false }));
                      }}
                      className={cx(errors.name && "ring-4 ring-blush/50")}
                    />
                    {errors.name && (
                      <span className="mt-1 block text-xs font-semibold text-blush">
                        Ponle un nombre a tu proyecto.
                      </span>
                    )}
                  </ClayField>

                  {/* Descripción */}
                  <ClayField
                    label="Descripción"
                    htmlFor="pdesc"
                    hint="Mínimo 20 caracteres. Explica el problema que resuelve."
                  >
                    <ClayTextarea
                      id="pdesc"
                      rows={4}
                      placeholder="Describe tu idea, a quién ayuda y en qué estás ahora..."
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        setErrors((x) => ({ ...x, description: false }));
                      }}
                      className={cx(errors.description && "ring-4 ring-blush/50")}
                    />
                    {errors.description && (
                      <span className="mt-1 block text-xs font-semibold text-blush">
                        Agrega una descripción de al menos 20 caracteres.
                      </span>
                    )}
                  </ClayField>

                  {/* Stack */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-ink">
                        Stack tecnológico
                      </span>
                      <span className="text-xs text-muted">
                        {stack.length} seleccionados
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {ALL_TECHS.map((tech) => {
                        const active = stack.includes(tech);
                        return (
                          <ChipToggle
                            key={tech}
                            active={active}
                            onClick={() => {
                              toggle(stack, setStack, tech);
                              setErrors((x) => ({ ...x, stack: false }));
                            }}
                          >
                            {tech}
                          </ChipToggle>
                        );
                      })}
                    </div>
                    {errors.stack && (
                      <span className="mt-2 block text-xs font-semibold text-blush">
                        Selecciona al menos una tecnología.
                      </span>
                    )}
                  </div>

                  {/* Etapa */}
                  <div>
                    <span className="mb-2 block text-sm font-semibold text-ink">
                      Etapa del proyecto
                    </span>
                    <div className="grid grid-cols-3 gap-2 rounded-clay bg-canvas p-1.5 clay-inset">
                      {STAGES.map((s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setStage(s)}
                          className={cx(
                            "relative rounded-clay-sm py-2.5 text-sm font-bold transition",
                            stage === s ? "text-white" : "text-muted hover:text-ink",
                          )}
                        >
                          {stage === s && (
                            <motion.span
                              layoutId="stage-pill"
                              className="absolute inset-0 rounded-clay-sm bg-violet clay-color-sm"
                              transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            />
                          )}
                          <span className="relative z-10">{s}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Roles */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-ink">
                        Roles que necesitas
                      </span>
                      <span className="text-xs text-muted">
                        {roles.length} seleccionados
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {ALL_ROLES.map((role) => {
                        const active = roles.includes(role);
                        return (
                          <ChipToggle
                            key={role}
                            active={active}
                            onClick={() => {
                              toggle(roles, setRoles, role);
                              setErrors((x) => ({ ...x, roles: false }));
                            }}
                          >
                            {role}
                          </ChipToggle>
                        );
                      })}
                    </div>
                    {errors.roles && (
                      <span className="mt-2 block text-xs font-semibold text-blush">
                        Selecciona al menos un rol.
                      </span>
                    )}
                  </div>
                </ClayCard>

                <div className="mt-6 flex flex-wrap justify-end gap-3">
                  <Link href="/dashboard">
                    <ClayButton type="button" variant="ghost">
                      Cancelar
                    </ClayButton>
                  </Link>
                  <ClayButton type="submit" size="lg" icon={Layers}>
                    Publicar idea
                  </ClayButton>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
    </main>
  );
}

/* Toggleable clay chip */
function ChipToggle({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.92 }}
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition",
        active
          ? "bg-violet text-white clay-color-sm"
          : "bg-canvas text-ink clay-inset hover:text-violet-deep",
      )}
    >
      {active ? (
        <Check className="size-3.5" strokeWidth={3} />
      ) : (
        <Plus className="size-3.5" strokeWidth={2.6} />
      )}
      {children}
    </motion.button>
  );
}
