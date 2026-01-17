import PersonalHero from "@/components/personal/PersonalHero";
import Projects from "@/components/personal/Projects";
import PersonalTechStack from "@/components/personal/PersonalTechStack";
import PersonalCTA from "@/components/personal/PersonalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <PersonalHero />
      <Projects />
      <PersonalTechStack />
      <PersonalCTA />
      <Footer />
    </main>
  );
};

export default Index;
