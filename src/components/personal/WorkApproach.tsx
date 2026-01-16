import { motion } from "framer-motion";
import { Layers, Target, ShieldCheck } from "lucide-react";

const approaches = [
  {
    icon: Layers,
    title: "Arquitectura clara",
    description: "Me esfuerzo en que el backend sea entendible, modular y bien estructurado.",
  },
  {
    icon: Target,
    title: "Orientación a negocio",
    description: "Pienso en cómo el software se va a usar, quién lo mantiene y cómo crece.",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilidad",
    description: "Prefiero soluciones correctas y mantenibles antes que atajos frágiles.",
  },
];

const WorkApproach = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cómo afronto los proyectos
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {approaches.map((approach, index) => (
            <motion.div
              key={approach.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-card border border-border text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <approach.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {approach.title}
              </h3>
              <p className="text-muted-foreground">
                {approach.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkApproach;
