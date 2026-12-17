const WHATSAPP_URL = "https://wa.me/5561992261209";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-media" aria-hidden="true">
        <video
          className="hero-video"
          src="/video/hero.mp4"
          poster="/video/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
      <div className="container hero-content">
        <span className="label">Ciência Aplicada ao Treinamento</span>
        <h1>
          <span className="line">
            <span>Performance. Estética.</span>
          </span>{" "}
          <span className="line">
            <span className="gold">Longevidade.</span>
          </span>
        </h1>
        <p className="lead">
          A Experiência BFORM foi criada para pessoas com rotina corrida que desejam resultados
          reais — sem transformar a academia em um segundo emprego.
        </p>
        <div className="actions">
          <a href={WHATSAPP_URL} className="btn btn-primary">
            Iniciar Minha Experiência BFORM
          </a>
          <a href="#metodo" className="btn btn-secondary">
            Conhecer o Método
          </a>
        </div>
      </div>
      <div className="container hero-foot">
        <span>@bformoficial</span>
        <span className="hero-scroll" aria-hidden="true" />
        <span>Brasília, DF</span>
      </div>
    </section>
  );
}
