import { motion } from "framer-motion";
import { Code2, Lightbulb } from "lucide-react";

const PersonalAbout = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Un perfil técnico con mentalidad práctica
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6 text-lg text-muted-foreground max-w-3xl mx-auto"
        >
          <p>
            Me especializo en desarrollo backend y sistemas de gestión. Me gusta el código limpio, 
            las arquitecturas bien pensadas y las soluciones que realmente se usan.
          </p>
          <p>
            No me interesa escribir software solo para que funcione hoy, sino para que pueda 
            mantenerse, escalar y evolucionar sin convertirse en un problema mañana.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6 mt-12"
        >
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Código limpio
            </h3>
            <p className="text-muted-foreground">
              Priorizo la legibilidad y mantenibilidad por encima de soluciones rápidas.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Visión a largo plazo
            </h3>
            <p className="text-muted-foreground">
              Pienso en cómo el software va a crecer y evolucionar con el tiempo.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalAbout;
