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
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Desarrollo backend que convierte ideas en{" "}
            <span className="text-gradient">sistemas reales</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Soy Rodrigo Rincón Parra, programador backend especializado en{" "}
          <span className="font-semibold text-foreground">Java y Spring Boot</span>. 
          Diseño y construyo aplicaciones robustas, escalables y pensadas para negocio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="hero" size="xl" onClick={scrollToProjects}>
            <FolderOpen className="w-5 h-5" />
            Ver proyectos
          </Button>
          <Button variant="heroOutline" size="xl" onClick={scrollToContact}>
            <Mail className="w-5 h-5" />
            Contactar
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalHero;
