import GlobalStyles from "./globalStyles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExperienceSection from "./components/ExperienceSection";
import EngineeringBento from "./components/EngineeringBento";
import AcademicSection from "./components/AcademicSection";
import TechStack from "./components/TechStack";
import ProjectsSection from "./components/ProjectsSection";
import ContactFooter from "./components/ContactFooter";

// Estrutura principal do portfólio dividida por seções independentes
export default function App() {
  return (
    <>
      <GlobalStyles />
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <EngineeringBento />
        <AcademicSection />
        <TechStack />
        <ProjectsSection />
      </main>
      <ContactFooter />
    </>
  );
}
