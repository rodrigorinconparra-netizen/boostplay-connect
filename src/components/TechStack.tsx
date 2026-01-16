import { motion } from "framer-motion";
import { Code, Database, Shield, Layers } from "lucide-react";

const TechStack = () => {
  const technologies = [
    { icon: Code, label: "Java & Spring Boot" },
    { icon: Shield, label: "APIs REST Seguras" },
    { icon: Database, label: "Bases SQL" },
    { icon: Layers, label: "Arquitectura Limpia" },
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
            Stack tecnológico
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Backend desarrollado con{" "}
            <span className="font-semibold text-foreground">
              Java y Spring Boot
            </span>
            , APIs REST seguras, gestión de datos con bases SQL y enfoque en
            arquitectura limpia y mantenible. El proyecto está pensado para
            evolucionar hacia un producto escalable y robusto.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-card shadow-card border border-border/50"
              >
                <tech.icon className="w-10 h-10 text-primary mb-3" />
                <span className="text-sm font-semibold text-foreground text-center">
                  {tech.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
