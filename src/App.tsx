import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import Rsvp from "./pages/Rsvp";
import Gifts from "./pages/Gifts";
import Info from "./pages/Info";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (
    <>
      <Nav />
      <main className={pathname === "/" ? "" : "with-pad"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/confirmar" element={<Rsvp />} />
          <Route path="/presentes" element={<Gifts />} />
          <Route path="/informacoes" element={<Info />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </>
  );
}
