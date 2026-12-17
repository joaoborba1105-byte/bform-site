import Image from "next/image";
import coach from "@/public/images/coach.jpg";

export default function Coach() {
  return (
    <section className="band coach" id="coach">
      <div className="container split">
        <div className="split-media reveal">
          <div className="split-media-inner">
            <Image
              src={coach}
              alt="João Victor Borba, coach da BFORM"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectFit: "cover", objectPosition: "50% 15%" }}
            />
          </div>
        </div>
        <div className="split-text reveal">
          <span className="label">Sobre o Coach</span>
          <h2 className="title">
            João Victor <span className="gold">Borba</span>
          </h2>
          <p className="coach-role">Personal Trainer — Graduado em Educação Física</p>
          <span className="card-rule" aria-hidden="true" />
          <p className="lead">
            Especialista em treinamento baseado em evidências, aplicando periodização, controle de
            RIR e gestão de fadiga ao planejamento de cada aluno.
          </p>
          <p className="coach-quote">
            Menos volume desnecessário. <span className="gold">Mais estratégia. Mais resultado.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
