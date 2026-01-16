import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const technologies = ["Java", "Spring Boot", "Angular", "MySQL"];

const Experience = () => {
  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Experiencia desarrollando para equipos
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-card rounded-2xl p-8 shadow-card border border-border"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">
                Desarrollador Backend
              </h3>
              <p className="text-muted-foreground text-sm">
                Prácticas en empresa
              </p>
            </div>
          </div>

          <p className="text-muted-foreground mb-6">
            He trabajado como desarrollador backend en prácticas en el desarrollo de una 
            aplicación web empresarial multitenant, participando en la creación de un sistema 
            que permite gestionar empresas, clientes, empleados, envíos y facturación desde 
            una plataforma centralizada.
          </p>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
