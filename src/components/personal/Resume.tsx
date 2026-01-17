import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code2, MapPin } from "lucide-react";

const Resume = () => {
  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Formación */}
          <div className="bg-card rounded-xl p-5 border border-border shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Formación</h3>
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <p className="font-medium text-foreground">DAM - Desarrollo de Aplicaciones Multiplataforma</p>
                <p className="text-muted-foreground">Programación, bases de datos y sistemas</p>
              </li>
              <li>
                <p className="font-medium text-foreground">SMR - Sistemas Microinformáticos y Redes</p>
                <p className="text-muted-foreground">Infraestructura y entorno técnico</p>
              </li>
            </ul>
          </div>

          {/* Experiencia */}
          <div className="bg-card rounded-xl p-5 border border-border shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Experiencia</h3>
            </div>
            <div className="text-sm">
              <p className="font-medium text-foreground">Desarrollador Backend</p>
              <p className="text-muted-foreground mb-2">Aplicación web empresarial multitenant</p>
              <p className="text-xs text-muted-foreground">
                Sistema de gestión de empresas, clientes, empleados, envíos y facturación
              </p>
            </div>
          </div>

          {/* Stack técnico */}
          <div className="bg-card rounded-xl p-5 border border-border shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Stack</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Java", "Spring Boot", "MySQL", "Angular", "Git", "REST APIs"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 bg-muted text-muted-foreground rounded-md text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Ubicación / Disponibilidad */}
          <div className="bg-card rounded-xl p-5 border border-border shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Disponibilidad</h3>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">📍 Toledo, España</li>
              <li className="text-muted-foreground">💼 Disponible para trabajar</li>
              <li className="text-muted-foreground">🌐 Remoto o presencial</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
