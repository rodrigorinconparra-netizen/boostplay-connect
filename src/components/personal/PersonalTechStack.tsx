import { motion } from "framer-motion";
import { Coffee, Globe, Database, GitBranch } from "lucide-react";

const technologies = [
  {
    icon: Coffee,
    name: "Java & Spring Boot",
    description: "Backend robusto y escalable",
  },
  {
    icon: Globe,
    name: "APIs REST",
    description: "Comunicación segura y eficiente",
  },
  {
    icon: Database,
    name: "SQL",
    description: "Gestión de datos estructurada",
  },
  {
    icon: GitBranch,
    name: "Git",
    description: "Control de versiones profesional",
  },
];

const PersonalTechStack = () => {
  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Stack principal
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trabajo principalmente con Java y Spring Boot para backend, APIs REST seguras, 
            bases de datos SQL y control de versiones con Git. Tengo experiencia integrando 
            frontend y backend en aplicaciones completas.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <tech.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{tech.name}</h3>
              <p className="text-sm text-muted-foreground">{tech.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PersonalTechStack;
