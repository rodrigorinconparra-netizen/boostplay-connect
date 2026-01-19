import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, FolderOpen } from "lucide-react";

const PersonalCTA = () => {
  const scrollToProjects = () => {
    document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="contacto" className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Construyamos algo que funcione de verdad
          </h2>
          <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto">
            Si buscas un desarrollador backend comprometido, con base sólida y 
            mentalidad de producto, hablemos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="xl"
              className="bg-white text-primary hover:bg-white/90 shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              asChild
            >
              <a href="https://wa.link/ehgjq4" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                Contactar
              </a>
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              onClick={scrollToProjects}
            >
              <FolderOpen className="w-5 h-5" />
              Ver proyectos
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalCTA;
