// Abertura com o logo, só na primeira visita da sessão.
// Quem decide se aparece é o script em app/layout.js (antes da página pintar).
import Image from "next/image";
import logo from "@/public/images/logo.jpg";

export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-mark">
        <Image src={logo} alt="" height={120} width={141} priority style={{ height: 120, width: "auto" }} />
        <span className="intro-line" />
      </div>
    </div>
  );
}
