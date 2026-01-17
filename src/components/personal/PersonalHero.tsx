import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FolderOpen, Mail } from "lucide-react";

const PersonalHero = () => {
  const scrollToProjects = () => {
    document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 md:py-32 bg-gradient-hero flex items-center justify-center px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-3">
            Rodrigo Rincón Parra
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto mb-3">
            Creo soluciones backend robustas y escalables, pensadas para negocio y fáciles de mantener.
          </p>
          <p className="text-lg md:text-xl text-primary font-semibold mb-8">
            Desarrollador Backend · Java & Spring Boot
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button variant="hero" size="lg" onClick={scrollToProjects}>
            <FolderOpen className="w-4 h-4" />
            Ver proyectos
          </Button>
          <Button variant="heroOutline" size="lg" onClick={scrollToContact}>
            <Mail className="w-4 h-4" />
            Contactar
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalHero;
