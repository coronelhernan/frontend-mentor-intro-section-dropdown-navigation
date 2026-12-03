import { useEffect, useState } from "react";
import Menu from "./Menu";
import DesktopNav from "./DesktopNav";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  // Escape para cerrar + bloqueo de scroll mientras el menú está abierto
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Si se agranda la pantalla a desktop, cerramos el menú mobile
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => {
      if (e.matches) setIsOpen(false);
    };

    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <nav aria-label="Principal" className="lg:ml-15 lg:flex-1">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        className="relative z-50 p-1 lg:hidden"
      >
        <img
          src={isOpen ? "/images/icon-close-menu.svg" : "/images/icon-menu.svg"}
          alt=""
          className="size-8"
        />
      </button>

      <Menu id="mobile-menu" isOpen={isOpen} onClose={closeMenu} />
      <DesktopNav />
    </nav>
  );
}
