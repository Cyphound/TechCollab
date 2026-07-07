"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Search,
  Sparkles,
  Rocket,
  Users,
  ShieldCheck,
  Layers,
  GraduationCap,
  ArrowRight,
  Zap,
  Heart,
  Compass,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { ClayButton, ClayCard, Badge } from "@/components/clay";
import { Reveal, staggerContainer, staggerItem } from "@/components/Reveal";

const STEPS = [
  {
    icon: Lightbulb,
    title: "Publica tu idea",
    text: "Describe tu proyecto, el stack y los roles que necesitas. En minutos.",
    accent: "bg-sun text-ink",
  },
  {
    icon: Search,
    title: "Busca equipo",
    text: "Explora perfiles y proyectos filtrando por tecnología, rol y etapa.",
    accent: "bg-sky text-ink",
  },
  {
    icon: Sparkles,
    title: "Matchmaking",
    text: "Nuestro algoritmo sugiere colaboradores compatibles con tu proyecto.",
    accent: "bg-violet text-white",
  },
  {
    icon: Rocket,
    title: "Desarrolla",
    text: "Arma tu equipo, coordina y lleva tu idea de prototipo a producto.",
    accent: "bg-mint text-ink",
  },
];

const BENEFITS = [
  {
    icon: Users,
    title: "Equipos que encajan",
    text: "Conecta con estudiantes y egresados cuyas habilidades complementan las tuyas.",
  },
  {
    icon: GraduationCap,
    title: "Hecho para Chile",
    text: "Pensado para carreras de Informática e Ingeniería en Sistemas, con convenios institucionales.",
  },
  {
    icon: Zap,
    title: "Del ramo al portafolio",
    text: "Transforma proyectos de curso en experiencia real que puedes mostrar.",
  },
  {
    icon: ShieldCheck,
    title: "Perfiles verificados",
    text: "Usuarios asociados a su universidad o convenio, para colaborar con confianza.",
  },
  {
    icon: Heart,
    title: "Impacto real",
    text: "Encuentra proyectos con propósito y suma tu talento donde importa.",
  },
  {
    icon: Layers,
    title: "Todo en un lugar",
    text: "Ideas, equipos, roles y stack tecnológico organizados en una sola plataforma.",
  },
];

/* Small decorative floating clay blob */
function FloatingCard({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
      }}
    >
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">
      {/* ---- Header ---- */}
      <header className="px-4 pt-5 sm:px-6">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-clay bg-surface/85 px-5 py-3 backdrop-blur-md clay">
          <Logo />
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/auth" className="hidden sm:block">
              <ClayButton variant="ghost" size="sm">
                Iniciar sesión
              </ClayButton>
            </Link>
            <Link href="/auth?tab=registro">
              <ClayButton size="sm" iconRight={ArrowRight}>
                <span className="sm:hidden">Inicia aquí</span>
                <span className="hidden sm:inline">Registrarse</span>
              </ClayButton>
            </Link>
          </div>
        </nav>
      </header>

      {/* ---- Hero ---- */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="bg-surface text-violet-deep clay-sm mb-5">
                <Sparkles className="size-3.5" strokeWidth={2.6} />
                Matchmaking para equipos de TI
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-4xl font-black leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              Encuentra el equipo
              <br />
              perfecto para tu
              <span className="relative ml-2 inline-block text-violet">
                idea
                <motion.span
                  className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-mint/60"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  style={{ originX: 0 }}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 max-w-md text-lg leading-relaxed text-muted"
            >
              TechCollab conecta a estudiantes y egresados de Informática e
              Ingeniería en Sistemas en Chile para construir proyectos reales,
              juntos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link href="/auth?tab=registro">
                <ClayButton size="lg" iconRight={ArrowRight}>
                  Comenzar gratis
                </ClayButton>
              </Link>
              <Link href="/explorar">
                <ClayButton size="lg" variant="surface" icon={Compass}>
                  Explorar proyectos
                </ClayButton>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-10 flex items-center gap-6 text-sm text-muted"
            >
              <div>
                <p className="text-2xl font-extrabold text-ink">+1.200</p>
                estudiantes
              </div>
              <div className="h-8 w-px bg-muted/25" />
              <div>
                <p className="text-2xl font-extrabold text-ink">+340</p>
                proyectos
              </div>
              <div className="h-8 w-px bg-muted/25" />
              <div>
                <p className="text-2xl font-extrabold text-ink">7</p>
                universidades
              </div>
            </motion.div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto h-[380px] w-full max-w-md">
            <FloatingCard className="absolute left-2 top-4 w-60" delay={0.1}>
              <ClayCard className="p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-clay-sm bg-violet text-white clay-color-sm">
                    <Layers className="size-5" strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="font-extrabold text-ink">AgendaMedica CL</p>
                    <p className="text-xs text-muted">React · Node · Postgres</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-1.5">
                  <Badge className="bg-mint/25 text-emerald-700">Prototipo</Badge>
                  <Badge className="bg-violet/15 text-violet-deep">
                    Backend
                  </Badge>
                </div>
              </ClayCard>
            </FloatingCard>

            <FloatingCard className="absolute right-0 top-32 w-52" delay={0.9}>
              <ClayCard className="p-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-extrabold text-violet-deep">
                    <Sparkles className="size-4" strokeWidth={2.6} />
                    94% match
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-ink">
                  Camila necesita un Frontend Developer
                </p>
                <div className="mt-3">
                  <ClayButton size="sm" variant="mint" className="w-full">
                    Postular
                  </ClayButton>
                </div>
              </ClayCard>
            </FloatingCard>

            <FloatingCard className="absolute bottom-2 left-8 w-56" delay={1.6}>
              <ClayCard className="flex items-center gap-3 p-4">
                <span className="grid size-10 place-items-center rounded-full bg-sun text-ink clay-color-sm">
                  <GraduationCap className="size-5" strokeWidth={2.4} />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink">Convenio UCH</p>
                  <p className="text-xs text-muted">Perfil verificado</p>
                </div>
              </ClayCard>
            </FloatingCard>
          </div>
        </div>
      </section>

      {/* ---- Cómo funciona ---- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal className="mb-12 text-center">
          <Badge className="bg-surface text-violet-deep clay-sm mb-3">
            Cómo funciona
          </Badge>
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
            De la idea al equipo en 4 pasos
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STEPS.map((step, i) => (
            <motion.div key={step.title} variants={staggerItem}>
              <ClayCard className="h-full p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`grid size-12 place-items-center rounded-clay-sm clay-color-sm ${step.accent}`}
                  >
                    <step.icon className="size-6" strokeWidth={2.3} />
                  </span>
                  <span className="text-4xl font-black text-canvas-2">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-snug text-muted">
                  {step.text}
                </p>
              </ClayCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ---- Beneficios ---- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal className="mb-12 text-center">
          <Badge className="bg-surface text-violet-deep clay-sm mb-3">
            Beneficios
          </Badge>
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Por qué colaborar en TechCollab
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BENEFITS.map((b) => (
            <motion.div key={b.title} variants={staggerItem}>
              <ClayCard interactive className="h-full p-6">
                <span className="grid size-12 place-items-center rounded-clay-sm bg-canvas text-violet clay-inset">
                  <b.icon className="size-6" strokeWidth={2.3} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-ink">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-muted">
                  {b.text}
                </p>
              </ClayCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ---- CTA final ---- */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-clay-lg bg-violet px-6 py-14 text-center clay-color sm:px-12">
            <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 size-52 rounded-full bg-white/10" />
            <h2 className="relative text-3xl font-black tracking-tight text-white sm:text-4xl">
              Tu próximo gran proyecto empieza aquí
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-white/80">
              Crea tu perfil, publica tu idea y deja que el matchmaking haga el
              resto.
            </p>
            <div className="relative mt-8 flex justify-center">
              <Link href="/auth?tab=registro">
                <ClayButton size="lg" variant="surface" iconRight={ArrowRight}>
                  Crear mi cuenta
                </ClayButton>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- Footer ---- */}
      <footer className="border-t border-surface-2 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Logo />
          <p className="text-sm text-muted">
            Prototipo académico · TechCollab Chile · 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
