// Depoimentos reais de alunos: apenas primeiro nome + texto, sem foto.
// Os itens entre colchetes são placeholders até receber os textos reais.
const TESTIMONIALS = [
  { name: "[Nome]", text: "[Depoimento do aluno]" },
  { name: "[Nome]", text: "[Depoimento do aluno]" },
  { name: "[Nome]", text: "[Depoimento do aluno]" }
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
        <div className="grid-3 band-body">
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
