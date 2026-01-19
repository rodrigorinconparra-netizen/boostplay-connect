import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, MessageCircle } from "lucide-react";

const FinalCTA = () => {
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
            ¿Quieres ver Boostplay en acción?
          </h2>
          <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto">
            Explora la demo de la aplicación o ponte en contacto conmigo para
            conocer el proyecto en detalle.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="xl"
              className="bg-white text-primary hover:bg-white/90 shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Play className="w-5 h-5" />
              Ver demo
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              asChild
            >
              <a href="https://wa.link/ehgjq4" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                Contacto
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
