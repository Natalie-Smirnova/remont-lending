import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { ProcessEvidence } from "@/components/sections/ProcessEvidence";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { ContactForm } from "@/components/sections/ContactForm";
import { PortfolioHandoff } from "@/components/sections/PortfolioHandoff";
import { ChatWidget } from "@/components/chat/ChatWidget";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CaseStudy />
        <ProcessEvidence />
        <Pricing />
        <Process />
        <Faq />
        <ContactForm />
        <PortfolioHandoff />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
