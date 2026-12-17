"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "Avaliação Estratégica",
    text: "Entendimento completo dos objetivos, rotina e histórico do aluno."
  },
  {
    num: "02",
    title: "Planejamento Individual",
    text: "Construção da estratégia de treino personalizada, sem modelos prontos."
  },
  {
    num: "03",
    title: "Acompanhamento Semanal",
    text: "Monitoramento próximo da evolução, com feedback direto do coach."
  },
  {
    num: "04",
    title: "Ajustes Contínuos",
    text: "Otimização constante da estratégia conforme a resposta do corpo."
  },
  {
    num: "05",
    title: "Evolução Consistente",
    text: "Resultados sustentáveis em estética, performance e saúde."
  }
];

export default function Process() {
  const [active, setActive] = useState(0);
  const list = useRef(null);

  useEffect(() => {
    const items = list.current?.querySelectorAll("[data-step]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.step));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="band process">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Como Funciona</span>
          <h2 className="title">
            Um processo em cinco etapas, <span className="gold">do diagnóstico à evolução.</span>
          </h2>
        </div>
        <div className="process-stage band-body">
          <div className="process-sticky" aria-hidden="true">
            <div className="process-counter">
              {STEPS.map((s, i) => (
                <span key={s.num} className={i === active ? "on" : ""}>
                  {s.num}
                </span>
              ))}
            </div>
            <div className="process-track">
              <span style={{ transform: `scaleY(${(active + 1) / STEPS.length})` }} />
            </div>
          </div>
          <ol className="process-steps" ref={list}>
            {STEPS.map((step, i) => (
              <li key={step.num} data-step={i} className={i === active ? "on" : ""}>
                <span className="step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
