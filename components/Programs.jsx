const WHATSAPP_URL = "https://wa.me/5561992261209";

// Modalidades de atendimento já citadas no site (FAQ e rodapé).
// Textos entre colchetes são placeholders: substitua pelo conteúdo real.
const PROGRAMS = [
  {
    tag: "Modalidade 01",
    name: "Presencial",
    text: "Na academia da preferência do aluno, conforme disponibilidade e logística operacional.",
    featured: true
  },
  {
    tag: "Modalidade 02",
    name: "Online",
    text: "[Descrição curta do acompanhamento online]"
  },
  {
    tag: "Modalidade 03",
    name: "Híbrido",
    text: "A estrutura também está preparada para atendimento híbrido, mediante disponibilidade."
  }
];

export default function Programs() {
  return (
    <section className="band programs" id="experiencia">
      <div className="container">
        <div className="band-head reveal">
          <span className="label">Experiência BFORM</span>
          <h2 className="title">
            Três formatos. <span className="gold">O mesmo método.</span>
          </h2>
        </div>
        <div className="grid-3 band-body">
          {PROGRAMS.map((p) => (
            <article className={`card program reveal${p.featured ? " featured" : ""}`} key={p.name}>
              <span className="label">{p.tag}</span>
              <h3 style={{ marginTop: 16 }}>{p.name}</h3>
              <span className="card-rule" aria-hidden="true" />
              <p>{p.text}</p>
              <a href={WHATSAPP_URL} className={`btn ${p.featured ? "btn-primary" : "btn-secondary"}`}>
                Iniciar Experiência
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
