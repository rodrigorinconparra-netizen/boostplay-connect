import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Differentiator = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Lo que nos diferencia
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Más que una app de reservas
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Boostplay no es solo una herramienta de reservas. Es una plataforma
            que une{" "}
            <span className="font-semibold text-foreground">
              comunidad, gestión y control de accesos
            </span>{" "}
            en un único sistema, reduciendo carga operativa y mejorando la
            experiencia de jugadores y clubes.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Differentiator;
