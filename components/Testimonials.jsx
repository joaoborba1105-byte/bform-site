// Depoimentos reais de alunos: apenas primeiro nome + texto, sem foto.
const TESTIMONIALS = [
  {
    name: "Anny",
    text: "Estou adorando treinar com você! Ter um direcionamento muda completamente a nossa relação com a academia: chegar e fazer só o que gostamos é muito cômodo, mas ter um treino personalizado e um professor sempre disposto faz toda a diferença. As mudanças são visíveis, sinto que estou evoluindo bem mais, fora a mudança nos hábitos também. Nunca que eu iria chegar na academia e fazer panturrilha por livre e espontânea vontade 😂 Sou muito grata pela atenção e paciência."
  },
  {
    name: "Juliane",
    text: "Minha experiência tem sido muito positiva! É um professor com muito conhecimento, profissionalismo, atencioso, e tem cuidado com as limitações das lesões que tive, sempre adaptando os treinos de acordo com minhas necessidades. Os treinos são excelentes, dinâmicos e muito bem elaborados."
  },
  {
    name: "Fabrício",
    text: "João é um profissional excepcional, pois concilia teoria e prática. Além de ser uma pessoa muito educada e didática na hora de explicar a execução e os objetivos de cada exercício."
  },
  {
    name: "Beatriz",
    text: "Com esses 6 meses de treinos contínuos, creio que seja o melhor momento do meu físico na vida! Agradeço por todo o manejo dos treinos a partir das minhas necessidades. Minha corrida melhorou bastante depois que ajustamos os treinos educativos com os de força."
  },
  {
    name: "Edimer",
    text: "Treinar com você tem sido uma experiência muito positiva! Além da competência profissional, o que mais admiro é a sua atenção, o cuidado na elaboração dos treinos e a preocupação com a minha constância. Esse acompanhamento individualizado faz toda a diferença na minha motivação e no meu comprometimento com os treinos. É muito bom contar com um profissional tão atencioso e dedicado. Recomendo muito o seu trabalho!"
  }
];

export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="band testimonials" id="depoimentos">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Depoimentos</span>
          <h2 className="title">
            Quem treina com método <span className="gold">sente a diferença.</span>
          </h2>
        </div>
        <div className="grid-3 testimonials-grid band-body">
          {TESTIMONIALS.map((t, i) => (
            <figure className="card testimonial reveal" key={i}>
              <blockquote>{t.text}</blockquote>
              <span className="card-rule" aria-hidden="true" />
              <figcaption>{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
