const PILLARS = [
  {
    code: "Ciência",
    title: "Ciência Aplicada",
    text: "Treinamento fundamentado em evidências científicas, com atualização constante do protocolo."
  },
  {
    code: "Progressão",
    title: "Progressão Estruturada",
    text: "Planejamento inteligente construído sobre sobrecarga progressiva mensurável."
  },
  {
    code: "Individual",
    title: "Atendimento Individualizado",
    text: "Cada aluno possui objetivos, limitações e rotina únicos — o plano parte disso."
  },
  {
    code: "Presença",
    title: "Acompanhamento Próximo",
    text: "Suporte contínuo e ajustes frequentes ao longo de toda a jornada."
  },
  {
    code: "Tempo",
    title: "Eficiência de Tempo",
    text: "Treinos objetivos, desenhados para entregar mais resultado em menos tempo."
  }
];

export default function Pillars() {
  return (
    <section className="band pillars">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Pilares</span>
          <h2 className="title">
            Cinco princípios <span className="gold">sustentam cada decisão de treino.</span>
          </h2>
        </div>
        <div className="pillars-grid band-body">
          {PILLARS.map((pillar) => (
            <div className="card reveal" key={pillar.code}>
              <span className="label">{pillar.code}</span>
              <span className="card-rule" aria-hidden="true" />
              <h3>{pillar.title}</h3>
              <p style={{ marginTop: 12 }}>{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
