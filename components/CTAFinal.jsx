const WHATSAPP_URL = "https://wa.me/5561992261209";

export default function CTAFinal() {
  return (
    <section className="band cta-final" id="contato">
      <div className="container band-head reveal">
        <span className="label">Comece Agora</span>
        <h2 className="title">
          Sua experiência BFORM <span className="gold">começa com uma conversa.</span>
        </h2>
        <p className="lead">Vagas limitadas — o acompanhamento é próximo e individual, por desenho.</p>
        <div className="actions">
          <a href={WHATSAPP_URL} className="btn btn-primary">
            Iniciar Minha Experiência BFORM
          </a>
        </div>
      </div>
    </section>
  );
}
