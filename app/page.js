import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Pillars from "@/components/Pillars";
import Programs from "@/components/Programs";
import Process from "@/components/Process";
import Science from "@/components/Science";
import Audience from "@/components/Audience";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import Coach from "@/components/Coach";
import FAQ from "@/components/FAQ";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import RevealInit from "@/components/RevealInit";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Intro from "@/components/Intro";

const Divider = () => <hr className="divider" />;

export default function Home() {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Divider />
        <Manifesto />
        <Divider />
        <Pillars />
        <Divider />
        <Programs />
        <Divider />
        <Process />
        <Divider />
        <Science />
        <Divider />
        <Audience />
        <Divider />
        <Results />
        <Divider />
        <Testimonials />
        <Divider />
        <Coach />
        <Divider />
        <FAQ />
        <Divider />
        <CTAFinal />
      </main>
      <Footer />
      <RevealInit />
    </>
  );
}
