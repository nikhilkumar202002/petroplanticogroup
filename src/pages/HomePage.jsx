import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Services from "../components/home/Services";
import Industries from "../components/home/Industries";
import Automation from "../components/home/Automation";
import Approach from "../components/shared/Approach";
import Advantage from "../components/home/Advantage";
import ProjectsVision from "../components/home/ProjectsVision";
import Contact from "../components/home/Contact";
import { usePageMeta } from "../hooks";

export default function HomePage() {
  usePageMeta(null, "Petroplantico provides industrial process engineering, piping design and advanced 3D plant modelling solutions for chemical, petrochemical and energy industries.");
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Industries />
      <Automation />
      <Approach />
      <Advantage />
      <ProjectsVision />
      <Contact />
    </>
  );
}
