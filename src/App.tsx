import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Credibility } from "./components/Credibility";
import { Statistics } from "./components/Statistics";
import { Roadblocks } from "./components/Roadblocks";
import { Testimonials } from "./components/Testimonials";
import { Services } from "./components/Services";
import { Story } from "./components/Story";
import { WhyWorkWithMe } from "./components/WhyWorkWithMe";
import { ACTFramework } from "./components/ACTFramework";
import { FreeResource } from "./components/FreeResource";
import { BloomTimeCTA } from "./components/BloomTimeCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen scroll-smooth">
      <Header />
      <Hero />
      <Credibility />
      <Testimonials />
      <Statistics />
      <Roadblocks />
      <Services />
      <Story />
      <WhyWorkWithMe />
      <ACTFramework />
      <FreeResource />
      <BloomTimeCTA />
      <Footer />
    </div>
  );
}