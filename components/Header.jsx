"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/public/images/logo.jpg";

const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#metodo", label: "Método BFORM" },
  { href: "#experiencia", label: "Experiência BFORM" },
  { href: "#resultados", label: "Resultados" },
  { href: "#coach", label: "Sobre o Coach" },
  { href: "#contato", label: "Contato" }
];

const WHATSAPP_URL = "https://wa.me/5561992261209";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${solid ? " solid" : ""}${open ? " menu-open" : ""}`} id="nav">
      <div className="container">
        <div className="header-top">
          <a href="#inicio" className="brand" aria-label="BFORM — início">
            <Image src={logo} alt="BFORM" height={44} width={52} priority style={{ height: 44, width: "auto" }} />
          </a>
          <a href={WHATSAPP_URL} className="btn btn-secondary header-cta">
            Iniciar Experiência
          </a>
          <button
            className="nav-toggle"
            id="navToggle"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <nav aria-label="Principal">
          <ul className={`nav-links${open ? " open" : ""}`} id="navLinks">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-links-cta">
              <a href={WHATSAPP_URL} className="btn btn-primary">
                Iniciar Experiência
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
