const FACTS = [
  { k: "Fundamento", v: "Evidência científica" },
  { k: "Abordagem", v: "Individual, não padronizada" },
  { k: "Duração média da sessão", v: "30 – 50 min" },
  { k: "Modelo", v: "Acompanhamento contínuo" },
  { k: "Objetivo", v: "Máximo resultado, mínimo tempo" }
];

export default function Manifesto() {
  return (
    <section className="band manifesto" id="metodo">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">O Método</span>
          <h2 className="title">
            A BFORM não vende treinos. <span className="gold">Entrega uma experiência.</span>
          </h2>
          <p className="lead">
            Uma experiência de treinamento premium, construída sobre ciência aplicada, estratégia e
            acompanhamento próximo — para quem valoriza resultados, saúde e tempo.
          </p>
        </div>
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
