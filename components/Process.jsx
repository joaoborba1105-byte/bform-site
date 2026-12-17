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
  return (
    <section className="band process">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Como Funciona</span>
          <h2 className="title">
            Um processo em cinco etapas, <span className="gold">do diagnóstico à evolução.</span>
          </h2>
        </div>
        <ol className="steps band-body" style={{ listStyle: "none" }}>
          {STEPS.map((step) => (
            <li className="reveal" key={step.num}>
              <span className="step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
