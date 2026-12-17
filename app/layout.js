import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap"
});

// Mostra a abertura do logo só na primeira visita da sessão (e nunca com "reduzir movimento").
const INTRO_SCRIPT = `try{if(!sessionStorage.getItem("bf-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-play");sessionStorage.setItem("bf-intro","1")}}catch(e){}`;

export const metadata = {
  metadataBase: new URL("https://bform.com.br"),
  title: "BFORM — Performance. Estética. Longevidade.",
  description:
    "A Experiência BFORM entrega treinamento premium baseado em ciência aplicada, estratégia e acompanhamento próximo para quem valoriza resultados, saúde e tempo.",
  keywords: [
    "personal trainer premium",
    "treinamento baseado em ciência",
    "BFORM",
    "hipertrofia",
    "performance",
    "consultoria fitness premium"
  ],
  openGraph: {
    title: "BFORM — Performance. Estética. Longevidade.",
    description:
      "Ciência aplicada para quem valoriza resultados e tempo. Conheça a Experiência BFORM.",
    url: "https://bform.com.br",
    siteName: "BFORM",
    images: ["/images/coach.jpg"],
    locale: "pt_BR",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
