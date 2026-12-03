import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { wedding } from "../config/wedding";

const I = {
  home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  rsvp: <path d="M4 5h16v14H4zM4 6l8 7 8-7" />,
  gift: <path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C10 5 6 5 7 8c.6 1.5 5 1 5 1zm0 0c2-4 6-4 5-1-.6 1.5-5 1-5 1z" />,
  info: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5" />,
};
const links = [
  { to: "/", label: "Início", icon: I.home },
  { to: "/confirmar", label: "Confirmar", icon: I.rsvp },
  { to: "/presentes", label: "Presentes", icon: I.gift },
  { to: "/informacoes", label: "Info", icon: I.info },
];

export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);
  const overHero = pathname === "/" && !scrolled;

  return (
    <nav className={`nav ${overHero ? "over-hero" : ""}`} aria-label="Navegação principal">
      <NavLink to="/" className="brand">{wedding.noivo[0]} & {wedding.noiva.replace(/[\[\]]/g, "")[0]}</NavLink>
      {links.map((l) => (
        <NavLink key={l.to} to={l.to} end className={({ isActive }) => (isActive ? "active" : "")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{l.icon}</svg>
          {l.label}
        </NavLink>
      ))}
    </nav>
  );
}
