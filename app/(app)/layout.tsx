import { Navbar } from "@/components/Navbar";

/**
 * Layout compartido de la app autenticada.
 * La Navbar vive aquí, por lo que NO se re-monta al navegar entre paginas
 * hermanas — queda fija. La animacion de transicion la maneja `template.tsx`,
 * que envuelve solo el contenido de cada pagina.
 */
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen pb-16">
      <Navbar />
      {children}
    </div>
  );
}
