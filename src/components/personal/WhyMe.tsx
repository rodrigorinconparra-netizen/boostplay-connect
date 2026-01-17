import { motion } from "framer-motion";
import { CheckCircle2, Wrench, TrendingUp, Shield } from "lucide-react";

const reasons = [
  {
    icon: Wrench,
    title: "Resuelvo problemas, no solo codifico",
    description: "Analizo el contexto de negocio antes de escribir una línea de código. Entiendo qué necesitas y construyo la solución adecuada.",
  },
  {
    icon: TrendingUp,
    title: "Código que escala contigo",
    description: "Diseño arquitecturas preparadas para crecer. No tendrás que reescribir todo cuando tu negocio evolucione.",
  },
  {
    icon: Shield,
    title: "Menos deuda técnica",
    description: "Priorizo código limpio y mantenible. Menos bugs, menos parches, menos dolores de cabeza a largo plazo.",
  },
  {
    icon: CheckCircle2,
    title: "Compromiso con resultados",
    description: "Me implico en cada proyecto como si fuera mío. No desaparezco hasta que funcione como debe.",
  },
];

const WhyMe = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            ¿Por qué trabajar conmigo?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            No solo entrego código. Entrego soluciones que funcionan y se mantienen.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card rounded-xl p-5 border border-border shadow-card"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <reason.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
