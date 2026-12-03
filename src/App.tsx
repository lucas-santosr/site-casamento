import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import { initMotion } from "./lib/motion";

/** Página única. /confirmar e /presentes continuam válidos como links diretos. */
const ALIAS: Record<string, string> = { "/confirmar": "confirmacao", "/presentes": "presentes" };

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const id = ALIAS[pathname] ?? location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 300);
  }, [pathname]);
  useEffect(() => initMotion(), []);
  return (<><div className="progress" aria-hidden /><Nav /><main><Home /></main></>);
}
