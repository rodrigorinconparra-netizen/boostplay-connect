import PersonalHero from "@/components/personal/PersonalHero";
import Resume from "@/components/personal/Resume";
import Projects from "@/components/personal/Projects";
import PersonalCTA from "@/components/personal/PersonalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <PersonalHero />
      <Resume />
      <Projects />
      <PersonalCTA />
      <Footer />
    </main>
  );
};

export default Index;
