import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Construyo software que conecta{" "}
            <span className="text-gradient">comunidades deportivas</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Soy Rodrigo Rincón, desarrollador backend y creador de{" "}
          <span className="font-semibold text-foreground">Boostplay</span>, una
          plataforma que digitaliza la gestión y la experiencia de los clubes de
          pádel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="hero" size="xl">
            <Play className="w-5 h-5" />
            Ver demo de Boostplay
          </Button>
          <Button variant="heroOutline" size="xl">
            <Mail className="w-5 h-5" />
            Contactar conmigo
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
