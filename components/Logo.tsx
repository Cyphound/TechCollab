import Link from "next/link";
import { cx } from "./clay";

export function Logo({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cx("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid size-10 place-items-center overflow-hidden rounded-clay-sm bg-surface p-1 clay-color-sm transition-transform group-hover:-rotate-6">
        {/* Marca en public/logo.webp. Usamos <img> plano (no next/image):
            es un logo de 40px, no necesita optimización y evita un caso
            borde de Turbopack al compartir el modulo en el limite cliente. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.webp"
          alt="TechCollab"
          width={40}
          height={40}
          className="size-full object-contain"
        />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-ink">
        Tech<span className="text-violet">Collab</span>
      </span>
    </Link>
  );
}
