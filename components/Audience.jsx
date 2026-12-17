const AUDIENCE = [
  { n: "01", label: "Rotina corrida" },
  { n: "02", label: "Quem valoriza tempo e eficiência" },
  { n: "03", label: "Saúde, estética e performance" },
  { n: "04", label: "Resultados sustentáveis, baseados em ciência" }
];

export default function Audience() {
  return (
    <section className="band audience">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Para Quem é a BFORM</span>
          <h2 className="title">
            Não é para quem procura um treino genérico.{" "}
            <span className="gold">É para quem quer um sistema.</span>
          </h2>
          <p className="lead">
            A BFORM foi desenhada para homens e mulheres que já entendem o valor do próprio tempo —
            profissionais ocupados, pais e mães, servidores públicos, autônomos e estudantes — e
            buscam saúde, estética e performance sem abrir mão de eficiência.
          </p>
        </div>
        <ul className="audience-list band-body">
          {AUDIENCE.map((item) => (
            <li className="reveal" key={item.n}>
              <span className="n">{item.n}</span>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
