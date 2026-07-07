/* ------------------------------------------------------------------ */
/*  Mock data — TechCollab                                             */
/*  Todo es estatico. No hay backend, API ni persistencia.            */
/* ------------------------------------------------------------------ */

export type Stage = "Idea" | "Prototipo" | "En desarrollo";

export type AccentColor = "violet" | "mint" | "peach" | "blush" | "sky" | "sun";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  stage: Stage;
  rolesNeeded: string[];
  author: string;
  authorUniversity: string;
  members: number;
  teamSize: number;
  matchScore?: number;
  accent: AccentColor;
}

export interface UserProfile {
  name: string;
  headline: string;
  university: string;
  userType: "Estudiante" | "Egresado";
  location: string;
  bio: string;
  skills: { name: string; level: number }[];
  preferredRoles: string[];
  activeProjects: Project[];
  completedProjects: {
    name: string;
    role: string;
    year: string;
    stack: string[];
    accent: AccentColor;
  }[];
}

/* ---- Catálogos reutilizables ---- */

export const ALL_TECHS = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Python",
  "Django",
  "PostgreSQL",
  "MongoDB",
  "Flutter",
  "React Native",
  "Figma",
  "TensorFlow",
  "Docker",
  "AWS",
  "GraphQL",
  "Vue",
];

export const ALL_ROLES = [
  "Backend Developer",
  "Frontend Developer",
  "Fullstack Developer",
  "Diseñador UX/UI",
  "Mobile Developer",
  "Data Scientist",
  "DevOps Engineer",
  "Product Manager",
  "QA Tester",
];

export const STAGES: Stage[] = ["Idea", "Prototipo", "En desarrollo"];

export const UNIVERSITIES = [
  "Universidad de Chile",
  "Pontificia Universidad Católica",
  "Universidad de Santiago (USACH)",
  "Universidad Técnica Federico Santa María",
  "Universidad de Concepción",
  "DUOC UC",
  "INACAP",
];

/* ---- Proyectos publicados por la comunidad ---- */

export const PROJECTS: Project[] = [
  {
    id: "p1",
    name: "AgendaMedica CL",
    tagline: "Reserva de horas médicas sin filas ni llamadas",
    description:
      "Plataforma web para que centros médicos pequeños gestionen citas online. Buscamos armar el equipo para llevar el prototipo a producción antes de fin de semestre.",
    stack: ["React", "Node.js", "PostgreSQL"],
    stage: "Prototipo",
    rolesNeeded: ["Backend Developer", "Diseñador UX/UI"],
    author: "Camila Rojas",
    authorUniversity: "Universidad de Chile",
    members: 2,
    teamSize: 5,
    matchScore: 94,
    accent: "violet",
  },
  {
    id: "p2",
    name: "EcoRuta",
    tagline: "Optimiza rutas de reciclaje para municipalidades",
    description:
      "App móvil que calcula rutas eficientes para camiones de reciclaje usando datos abiertos. Ya tenemos el modelo de optimización, falta la interfaz móvil.",
    stack: ["React Native", "Python", "TensorFlow"],
    stage: "En desarrollo",
    rolesNeeded: ["Mobile Developer", "Data Scientist"],
    author: "Matías Fuentes",
    authorUniversity: "Universidad Técnica Federico Santa María",
    members: 3,
    teamSize: 6,
    matchScore: 88,
    accent: "mint",
  },
  {
    id: "p3",
    name: "StudyMatch",
    tagline: "Encuentra compañeros de estudio por ramo y horario",
    description:
      "Idea inicial para conectar estudiantes de la misma carrera según sus ramos y disponibilidad. Buscamos co-fundadores técnicos para partir de cero.",
    stack: ["Next.js", "TypeScript", "MongoDB"],
    stage: "Idea",
    rolesNeeded: ["Fullstack Developer", "Product Manager"],
    author: "Valentina Soto",
    authorUniversity: "Pontificia Universidad Católica",
    members: 1,
    teamSize: 4,
    matchScore: 82,
    accent: "peach",
  },
  {
    id: "p4",
    name: "FinanzApp Estudiante",
    tagline: "Control de gastos pensado para el bolsillo universitario",
    description:
      "App para registrar gastos, becas y beneficios estudiantiles. El backend está avanzado; necesitamos frontend y una identidad visual clara.",
    stack: ["Django", "Python", "React"],
    stage: "En desarrollo",
    rolesNeeded: ["Frontend Developer", "Diseñador UX/UI"],
    author: "Diego Muñoz",
    authorUniversity: "Universidad de Santiago (USACH)",
    members: 4,
    teamSize: 5,
    matchScore: 79,
    accent: "sky",
  },
  {
    id: "p5",
    name: "TutorIA",
    tagline: "Tutor de programación asistido por IA para novatos",
    description:
      "Chatbot que explica ejercicios de programación paso a paso. Tenemos la integración base y buscamos mejorar el prototipo con mejor UX y despliegue.",
    stack: ["Next.js", "Python", "Docker"],
    stage: "Prototipo",
    rolesNeeded: ["DevOps Engineer", "Frontend Developer"],
    author: "Francisca Herrera",
    authorUniversity: "Universidad de Concepción",
    members: 2,
    teamSize: 4,
    matchScore: 76,
    accent: "blush",
  },
  {
    id: "p6",
    name: "MercadoFeria",
    tagline: "Marketplace para ferias libres y productores locales",
    description:
      "Idea para digitalizar las ferias libres del barrio con pedidos anticipados. Partimos desde la investigación de usuarios y el diseño.",
    stack: ["Vue", "Node.js", "MongoDB"],
    stage: "Idea",
    rolesNeeded: ["Diseñador UX/UI", "Backend Developer", "Product Manager"],
    author: "Ignacio Vera",
    authorUniversity: "DUOC UC",
    members: 1,
    teamSize: 5,
    matchScore: 71,
    accent: "sun",
  },
];

/* ---- Perfil del usuario logueado (demo) ---- */

export const CURRENT_USER: UserProfile = {
  name: "Sofía Andrade",
  headline: "Estudiante de Ingeniería en Sistemas | Fullstack en formación",
  university: "Universidad de Chile",
  userType: "Estudiante",
  location: "Santiago, Chile",
  bio: "Me apasiona construir productos útiles y aprender en equipo. Actualmente enfocada en desarrollo web con React y Node, buscando proyectos con impacto social.",
  skills: [
    { name: "React", level: 85 },
    { name: "TypeScript", level: 78 },
    { name: "Node.js", level: 70 },
    { name: "PostgreSQL", level: 62 },
    { name: "Figma", level: 55 },
  ],
  preferredRoles: ["Frontend Developer", "Fullstack Developer"],
  activeProjects: [PROJECTS[0], PROJECTS[2]],
  completedProjects: [
    {
      name: "Portal Voluntariado UCH",
      role: "Frontend Developer",
      year: "2025",
      stack: ["React", "TypeScript"],
      accent: "mint",
    },
    {
      name: "Bot Recordatorios Ramos",
      role: "Fullstack Developer",
      year: "2024",
      stack: ["Node.js", "MongoDB"],
      accent: "sky",
    },
  ],
};

/* ---- Proyectos activos del usuario en el dashboard ---- */

export const MY_ACTIVE_PROJECTS = CURRENT_USER.activeProjects;

/* Recomendados = ordenados por matchScore, excluyendo los propios */
export const RECOMMENDED_PROJECTS = [...PROJECTS]
  .filter((p) => !MY_ACTIVE_PROJECTS.some((mp) => mp.id === p.id))
  .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0));

/* ------------------------------------------------------------------ */
/*  Detalle de proyecto                                                */
/* ------------------------------------------------------------------ */

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}

/** Es el usuario logueado parte del equipo de este proyecto? */
export function isMember(id: string): boolean {
  return MY_ACTIVE_PROJECTS.some((p) => p.id === id);
}

export interface TeamMember {
  name: string;
  role: string;
  you?: boolean;
}

export type TaskStatus = "Por hacer" | "En progreso" | "Hecho";

export interface TaskItem {
  title: string;
  status: TaskStatus;
  assignee: string;
}

export interface ActivityItem {
  text: string;
  time: string;
}

/* Equipos actuales (para todos los proyectos, se muestra en ambas vistas) */
export const PROJECT_TEAMS: Record<string, TeamMember[]> = {
  p1: [
    { name: "Camila Rojas", role: "Product Manager / Fundadora" },
    { name: "Sofía Andrade", role: "Frontend Developer", you: true },
  ],
  p2: [
    { name: "Matías Fuentes", role: "Data Scientist / Fundador" },
    { name: "Pedro Alarcón", role: "Backend Developer" },
    { name: "Josefa Lira", role: "Mobile Developer" },
  ],
  p3: [{ name: "Valentina Soto", role: "Fullstack Developer / Fundadora" }],
  p4: [
    { name: "Diego Muñoz", role: "Backend Developer / Fundador" },
    { name: "Antonia Paredes", role: "Backend Developer" },
    { name: "Tomás Reyes", role: "Data Scientist" },
    { name: "Nicolás Vega", role: "DevOps Engineer" },
  ],
  p5: [
    { name: "Francisca Herrera", role: "Fullstack Developer / Fundadora" },
    { name: "Ignacia Torres", role: "Backend Developer" },
  ],
  p6: [{ name: "Ignacio Vera", role: "Product Manager / Fundador" }],
};

/* Tareas — solo para proyectos donde el usuario ya trabaja */
export const PROJECT_TASKS: Record<string, TaskItem[]> = {
  p1: [
    { title: "Landing informativa del servicio", status: "Hecho", assignee: "Camila Rojas" },
    { title: "Diseñar flujo de reserva de horas", status: "En progreso", assignee: "Sofía Andrade" },
    { title: "Modelar base de datos de pacientes", status: "Por hacer", assignee: "Sin asignar" },
    { title: "Integrar calendario y notificaciones", status: "Por hacer", assignee: "Sin asignar" },
  ],
  p3: [
    { title: "Definir modelo de datos de ramos", status: "En progreso", assignee: "Valentina Soto" },
    { title: "Prototipo de pantalla de match", status: "En progreso", assignee: "Sofía Andrade" },
    { title: "Investigación de usuarios (encuesta)", status: "Hecho", assignee: "Valentina Soto" },
    { title: "Definir stack y repositorio", status: "Por hacer", assignee: "Sin asignar" },
  ],
};

/* Actividad reciente — solo para proyectos donde el usuario ya trabaja */
export const PROJECT_ACTIVITY: Record<string, ActivityItem[]> = {
  p1: [
    { text: "Camila creó la tarea 'Integrar calendario y notificaciones'", time: "hace 2 horas" },
    { text: "Sofía avanzó en 'Diseñar flujo de reserva de horas'", time: "ayer" },
    { text: "Camila marcó 'Landing informativa' como completada", time: "hace 3 días" },
  ],
  p3: [
    { text: "Valentina completó la 'Investigación de usuarios'", time: "hace 5 horas" },
    { text: "Sofía se unió al equipo como Frontend Developer", time: "hace 2 días" },
    { text: "Valentina publicó el proyecto en TechCollab", time: "hace 4 días" },
  ],
};
