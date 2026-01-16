import { motion } from "framer-motion";
import { AlertTriangle, Clock, MessageCircle, FileSpreadsheet } from "lucide-react";

const Problem = () => {
  const problems = [
    { icon: MessageCircle, label: "WhatsApp fragmentado" },
    { icon: FileSpreadsheet, label: "Hojas de cálculo" },
    { icon: Clock, label: "Pérdida de tiempo" },
    { icon: AlertTriangle, label: "Errores manuales" },
  ];

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            El problema
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Muchos clubes gestionan reservas, jugadores y comunicación de forma
            fragmentada: WhatsApp, hojas de cálculo, apps genéricas o procesos
            manuales. Esto genera{" "}
            <span className="font-semibold text-foreground">
              errores, pérdida de tiempo y una experiencia pobre
            </span>{" "}
            para los jugadores.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {problems.map((problem, index) => (
              <motion.div
                key={problem.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center p-6 rounded-2xl bg-destructive/5 border border-destructive/10"
              >
                <problem.icon className="w-8 h-8 text-destructive/70 mb-3" />
                <span className="text-sm font-medium text-foreground text-center">
                  {problem.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;
