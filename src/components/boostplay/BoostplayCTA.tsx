import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const BoostplayCTA = () => {
  return (
    <section className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Quieres automatizar tu club?
          </h2>
          <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto">
            Descubre cómo Boostplay puede transformar la gestión de tus instalaciones deportivas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="xl"
              className="bg-white text-primary hover:bg-white/90 shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              asChild
            >
              <a href="https://boostplay4.es" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-5 h-5" />
                Ir a boostplay4.es
              </a>
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              asChild
            >
              <Link to="/">
                <ArrowLeft className="w-5 h-5" />
                Volver al portfolio
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BoostplayCTA;
