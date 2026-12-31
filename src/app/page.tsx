import Navbar from "./components/nav";
import AboutSection from "./components/About";
import SocialLinks from "./components/socials";
import HeroSection from "./components/hero";
import JobExperience from "./components/works";
import ProjectCard from "./components/projects";
import NoteworthyProjects from "./components/other-projects";
import EducationSkills from "./components/education-skills";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <SocialLinks />
      <main className="mx-auto max-w-7xl px-6 sm:px-10">
        <HeroSection />
        <AboutSection />
        <JobExperience />
        <ProjectCard />
        <NoteworthyProjects />
        <EducationSkills />
        <Footer />
      </main>
    </div>
  );
}
