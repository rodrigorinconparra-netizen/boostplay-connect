import { motion } from "framer-motion";
import { Wrench, Database, GitBranch, Server } from "lucide-react";

const TechnicalRole = () => {
  const roles = [
    { icon: Server, label: "Arquitectura Backend" },
    { icon: GitBranch, label: "Lógica de Negocio" },
    { icon: Database, label: "Integración de Sistemas" },
    { icon: Wrench, label: "Diseño Técnico" },
  ];

  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Mi rol en Boostplay
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Boostplay es un proyecto desarrollado por mí de principio a fin,
            encargándome de la{" "}
            <span className="font-semibold text-foreground">
              arquitectura backend
            </span>
            , la lógica de negocio, la integración de sistemas externos y el
            diseño de la solución técnica para escalar con el crecimiento de los
            clubes.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {roles.map((role, index) => (
              <motion.div
                key={role.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center p-6 rounded-2xl bg-card shadow-card border border-border/50"
              >
                <role.icon className="w-8 h-8 text-primary mb-3" />
                <span className="text-sm font-medium text-foreground text-center">
                  {role.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalRole;
