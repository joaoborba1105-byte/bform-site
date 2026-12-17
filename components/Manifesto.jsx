import ScrollWords from "./ScrollWords";

const FACTS = [
  { k: "Fundamento", v: "Evidência científica" },
  { k: "Abordagem", v: "Individual, não padronizada" },
  { k: "Duração média da sessão", v: "30 – 50 min" },
  { k: "Modelo", v: "Acompanhamento contínuo" },
  { k: "Objetivo", v: "Máximo resultado, mínimo tempo" }
];

const STATEMENT = [
  { text: "A BFORM não vende treinos." },
  { text: "Entrega uma experiência", gold: true },
  {
    text: "de treinamento premium, construída sobre ciência aplicada, estratégia e acompanhamento próximo — para quem valoriza resultados, saúde e tempo."
  }
];

export default function Manifesto() {
  return (
    <section className="band manifesto" id="metodo">
      <div className="container">
        <span className="label reveal">O Método</span>
        <ScrollWords parts={STATEMENT} className="manifesto-statement" />
        <ul className="facts band-body reveal">
          {FACTS.map((f) => (
            <li key={f.k}>
              <span className="k">{f.k}</span>
              <span className="v">{f.v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
