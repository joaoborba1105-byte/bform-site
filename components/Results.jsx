const RESULTS = [
  {
    metric: "30",
    unit: "–50min",
    desc: "Sessões objetivas, sem tempo desperdiçado na academia.",
    ctx: "Duração média"
  },
  {
    metric: "8",
    unit: "sem.",
    desc: "Ciclo de mesociclo com progressão mensurável e ajuste de carga.",
    ctx: "Estrutura de treino"
  },
  {
    metric: "100",
    unit: "%",
    desc: "Planejamento individual — nenhum aluno treina em um plano padrão.",
    ctx: "Personalização"
  }
];

export default function Results() {
  return (
    <section className="band results" id="resultados">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Resultados</span>
          <h2 className="title">
            O que a experiência entrega, <span className="gold">em números.</span>
          </h2>
        </div>
        <div className="grid-3 results-grid band-body">
          {RESULTS.map((r) => (
            <div className="card reveal" key={r.ctx}>
              <div className="metric">
                <span className="count" data-count={r.metric}>
                  {r.metric}
                </span>
                <span className="unit">{r.unit}</span>
              </div>
              <span className="ctx">{r.ctx}</span>
              <span className="card-rule" aria-hidden="true" />
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
