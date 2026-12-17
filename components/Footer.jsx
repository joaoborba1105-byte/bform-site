import Image from "next/image";
import logo from "@/public/images/logo.jpg";

export default function Footer() {
  return (
    <footer className="site-footer">
      <hr className="divider" />
      <div className="container" style={{ paddingTop: 56 }}>
        <div className="footer-brand">
          <Image src={logo} alt="BFORM" height={56} width={66} style={{ height: 56, width: "auto" }} />
        </div>
        <p className="footer-tag">
          Performance, estética e longevidade através de ciência aplicada ao treinamento.
        </p>
        <nav className="footer-links" aria-label="Rodapé">
          <a href="#metodo">Método BFORM</a>
          <a href="#experiencia">Experiência BFORM</a>
          <a href="#resultados">Resultados</a>
          <a href="#coach">Sobre o Coach</a>
          <a href="https://wa.me/5561992261209">+55 61 99226-1209</a>
          <a href="https://instagram.com/bformoficial" target="_blank" rel="noopener noreferrer">
            @bformoficial
          </a>
        </nav>
        <p className="footer-note">
          Presencial — academia de preferência do aluno · Online e híbrido, mediante disponibilidade
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BFORM. Todos os direitos reservados.</span>
          <span>Performance — Estética — Longevidade</span>
        </div>
      </div>
    </footer>
  );
}
