"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  User,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Briefcase,
  Building2,
  CheckCircle2,
  Sparkles,
  Users,
  Rocket,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import {
  ClayButton,
  ClayInput,
  ClaySelect,
  ClayField,
  cx,
} from "@/components/clay";
import { UNIVERSITIES } from "@/lib/data";

type Tab = "login" | "registro";
type UserType = "Estudiante" | "Egresado";

function AuthForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initialTab: Tab = params.get("tab") === "registro" ? "registro" : "login";

  const [tab, setTab] = useState<Tab>(initialTab);
  const [userType, setUserType] = useState<UserType>("Estudiante");
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    university: "",
    convenio: "",
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  function set(field: string, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: false }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, boolean> = {};
    if (!values.email.trim() || !values.email.includes("@")) next.email = true;
    if (!values.password.trim() || values.password.length < 6)
      next.password = true;
    if (tab === "registro") {
      if (!values.name.trim()) next.name = true;
      if (!values.university) next.university = true;
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      // Prototipo: no hay auth real, solo navegamos al panel.
      router.push("/dashboard");
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      {/* ---- Left: branding panel ---- */}
      <div className="relative hidden overflow-hidden bg-violet p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-16 top-10 size-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -left-10 bottom-0 size-72 rounded-full bg-white/10" />

        <Logo href="/" className="relative [&_span:last-child]:text-white [&_span]:text-white" />

        <div className="relative">
          <h2 className="text-4xl font-black leading-tight">
            Construye proyectos reales, en equipo.
          </h2>
          <p className="mt-4 max-w-sm text-white/80">
            Únete a la comunidad de estudiantes y egresados de TI que ya están
            colaborando en Chile.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: Sparkles, text: "Matchmaking inteligente de equipos" },
              { icon: Users, text: "Perfiles verificados por convenio" },
              { icon: Rocket, text: "De la idea al portafolio" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-clay-sm bg-white/15">
                  <Icon className="size-5" strokeWidth={2.3} />
                </span>
                <span className="font-semibold text-white/90">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-white/60">
          Prototipo académico · TechCollab Chile
        </p>
      </div>

      {/* ---- Right: form ---- */}
      <div className="flex flex-col px-5 py-8 sm:px-10">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/">
            <ClayButton variant="ghost" size="sm" icon={ArrowLeft}>
              Volver
            </ClayButton>
          </Link>
          <div className="lg:hidden">
            <Logo href="/" />
          </div>
        </div>

        <div className="mx-auto w-full max-w-md flex-1">
          <h1 className="text-3xl font-black tracking-tight text-ink">
            {tab === "login" ? "Bienvenido de vuelta" : "Crea tu cuenta"}
          </h1>
          <p className="mt-1.5 text-muted">
            {tab === "login"
              ? "Ingresa para encontrar tu próximo equipo."
              : "Empieza a colaborar en minutos."}
          </p>

          {/* Tabs */}
          <div className="mt-6 grid grid-cols-2 gap-1 rounded-clay bg-canvas p-1.5 clay-inset">
            {(["login", "registro"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t);
                  setErrors({});
                }}
                className={cx(
                  "relative rounded-clay-sm py-2.5 text-sm font-bold transition",
                  tab === t ? "text-white" : "text-muted hover:text-ink",
                )}
              >
                {tab === t && (
                  <motion.span
                    layoutId="auth-tab"
                    className="absolute inset-0 rounded-clay-sm bg-violet clay-color-sm"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">
                  {t === "login" ? "Iniciar sesión" : "Registrarse"}
                </span>
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <AnimatePresence mode="popLayout">
              {tab === "registro" && (
                <motion.div
                  key="reg-fields-top"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  {/* User type */}
                  <div>
                    <span className="mb-1.5 block text-sm font-semibold text-ink">
                      Tipo de usuario
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {(
                        [
                          { key: "Estudiante", icon: GraduationCap },
                          { key: "Egresado", icon: Briefcase },
                        ] as { key: UserType; icon: typeof GraduationCap }[]
                      ).map(({ key, icon: Icon }) => {
                        const active = userType === key;
                        return (
                          <button
                            type="button"
                            key={key}
                            onClick={() => setUserType(key)}
                            className={cx(
                              "flex items-center gap-2 rounded-clay-sm px-4 py-3 text-sm font-bold transition",
                              active
                                ? "bg-violet text-white clay-color-sm"
                                : "bg-canvas text-muted clay-inset hover:text-ink",
                            )}
                          >
                            <Icon className="size-4" strokeWidth={2.4} />
                            {key}
                            {active && (
                              <CheckCircle2 className="ml-auto size-4" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <ClayField label="Nombre completo" htmlFor="name">
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                      <ClayInput
                        id="name"
                        placeholder="Sofía Andrade"
                        className={cx(
                          "pl-11",
                          errors.name && "ring-4 ring-blush/50",
                        )}
                        value={values.name}
                        onChange={(e) => set("name", e.target.value)}
                      />
                    </div>
                    {errors.name && (
                      <span className="mt-1 block text-xs font-semibold text-blush">
                        Ingresa tu nombre.
                      </span>
                    )}
                  </ClayField>
                </motion.div>
              )}
            </AnimatePresence>

            <ClayField label="Correo electrónico" htmlFor="email">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                <ClayInput
                  id="email"
                  type="email"
                  placeholder="tu@universidad.cl"
                  className={cx("pl-11", errors.email && "ring-4 ring-blush/50")}
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              </div>
              {errors.email && (
                <span className="mt-1 block text-xs font-semibold text-blush">
                  Ingresa un correo válido.
                </span>
              )}
            </ClayField>

            <ClayField label="Contraseña" htmlFor="password">
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                <ClayInput
                  id="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  className={cx(
                    "pl-11",
                    errors.password && "ring-4 ring-blush/50",
                  )}
                  value={values.password}
                  onChange={(e) => set("password", e.target.value)}
                />
              </div>
              {errors.password && (
                <span className="mt-1 block text-xs font-semibold text-blush">
                  La contraseña debe tener al menos 6 caracteres.
                </span>
              )}
            </ClayField>

            <AnimatePresence mode="popLayout">
              {tab === "registro" && (
                <motion.div
                  key="reg-fields-bottom"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  <ClayField label="Universidad / Institución" htmlFor="university">
                    <div className="relative">
                      <GraduationCap className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                      <ClaySelect
                        id="university"
                        className={cx(
                          "pl-11",
                          errors.university && "ring-4 ring-blush/50",
                        )}
                        value={values.university}
                        onChange={(e) => set("university", e.target.value)}
                      >
                        <option value="">Selecciona tu institución</option>
                        {UNIVERSITIES.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </ClaySelect>
                    </div>
                    {errors.university && (
                      <span className="mt-1 block text-xs font-semibold text-blush">
                        Selecciona tu institución.
                      </span>
                    )}
                  </ClayField>

                  <ClayField
                    label="Convenio institucional (opcional)"
                    htmlFor="convenio"
                    hint="Si tu carrera o facultad tiene un convenio con TechCollab, ingresa el código."
                  >
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                      <ClayInput
                        id="convenio"
                        placeholder="Ej: CONV-UCH-2026"
                        className="pl-11"
                        value={values.convenio}
                        onChange={(e) => set("convenio", e.target.value)}
                      />
                    </div>
                  </ClayField>
                </motion.div>
              )}
            </AnimatePresence>

            <ClayButton type="submit" size="lg" className="w-full" iconRight={ArrowRight}>
              {tab === "login" ? "Ingresar" : "Crear cuenta"}
            </ClayButton>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            {tab === "login" ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
            <button
              onClick={() => {
                setTab(tab === "login" ? "registro" : "login");
                setErrors({});
              }}
              className="font-bold text-violet hover:text-violet-deep"
            >
              {tab === "login" ? "Regístrate" : "Inicia sesión"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={null}>
      <AuthForm />
    </Suspense>
  );
}
