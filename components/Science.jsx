const TAGS = [
  "Sobrecarga Progressiva",
  "Gestão da Fadiga",
  "Controle de Volume",
  "RIR",
  "Tensão Mecânica",
  "Exercícios de Alto Retorno",
  "Progressão Mensurável"
];

const STATS = [
  { num: "8", label: "Semanas por mesociclo" },
  { num: "30–50", label: "Minutos por sessão" },
  { num: "1:1", label: "Acompanhamento individual" },
  { num: "7d", label: "Ciclo de ajuste" }
];

export default function Science() {
  return (
    <section className="band science" id="metodologia">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Metodologia</span>
          <h2 className="title">
            Cada variável do treino é calculada <span className="gold">— não estimada.</span>
          </h2>
          <p className="lead">
            A metodologia BFORM organiza sobrecarga progressiva, gestão de fadiga e controle de
            volume em um sistema único. O objetivo é obter o máximo resultado utilizando o mínimo
            tempo necessário.
          </p>
        </div>
        <div className="band-body reveal">
          <ul className="tags">
            {TAGS.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <ul className="stats">
            {STATS.map((stat) => (
              <li key={stat.label}>
                <span className="num">
                  {stat.num.split(/(\d+)/).map((part, i) =>
                    /^\d+$/.test(part) ? (
                      <span key={i} data-count={part}>
                        {part}
                      </span>
                    ) : (
                      part
                    )
                  )}
                </span>
                <span className="txt">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
