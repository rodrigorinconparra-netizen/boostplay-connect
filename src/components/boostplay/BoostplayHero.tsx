import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Key, ExternalLink } from "lucide-react";
import logo from "@/assets/logo-boostplay.jpg";

const BoostplayHero = () => {
  return (
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <img
            src={logo}
            alt="Boostplay Logo"
            className="w-24 h-24 rounded-3xl shadow-elevated mx-auto"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            La plataforma que{" "}
            <span className="text-gradient">automatiza tu club</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6"
        >
          Boostplay conecta comunidad, gestión y tecnología para cualquier instalación deportiva: 
          pádel, gimnasios y más. Reservas, administración y{" "}
          <span className="font-semibold text-foreground">
            control de accesos con cerraduras inteligentes
          </span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-600 font-medium">
            <Key className="w-4 h-4" />
            Tecnología de acceso sin llaves
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="hero" size="xl" asChild>
            <a href="https://boostplay.es" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-5 h-5" />
              Visitar boostplay.es
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BoostplayHero;
