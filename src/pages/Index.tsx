import PersonalHero from "@/components/personal/PersonalHero";
import PersonalAbout from "@/components/personal/PersonalAbout";
import Education from "@/components/personal/Education";
import WorkApproach from "@/components/personal/WorkApproach";
import Experience from "@/components/personal/Experience";
import Projects from "@/components/personal/Projects";
import PersonalTechStack from "@/components/personal/PersonalTechStack";
import WhyHireMe from "@/components/personal/WhyHireMe";
import PersonalCTA from "@/components/personal/PersonalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <PersonalHero />
      <PersonalAbout />
      <Education />
      <WorkApproach />
      <Experience />
      <Projects />
      <PersonalTechStack />
      <WhyHireMe />
      <PersonalCTA />
      <Footer />
    </main>
  );
};

export default Index;
