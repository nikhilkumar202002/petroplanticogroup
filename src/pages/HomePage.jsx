import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Services from "../components/home/Services";
import Industries from "../components/home/Industries";
import Approach from "../components/shared/Approach";
import Advantage from "../components/home/Advantage";
import ProjectsVision from "../components/home/ProjectsVision";
import Commitment from "../components/home/Commitment";
import Contact from "../components/home/Contact";
import { usePageMeta } from "../hooks";
import { HOME } from "../data/content";

export default function HomePage() {
  usePageMeta(null, "Petroplantico Group is an industrial engineering design company offering process engineering, piping design, 3D plant modelling and distillery automation solutions for process industries.");
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Advantage />
      <Industries />
      <Approach label="05 / Our Methodology" title={["From Engineering Concepts", "to Detailed Design"]} steps={HOME.steps} />
      <ProjectsVision />
      <Commitment />
      <Contact />
    </>
  );
}
