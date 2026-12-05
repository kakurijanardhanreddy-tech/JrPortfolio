
import { About, Contact, Experience, Hero, Skills, TechStrip, Work } from "./components";
import Achievements from "./components/Achievements";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStrip />
      <About />
      <Work />
      <Experience />
      <Skills />
      <Achievements />
      <Contact />
    </>
  );
}
