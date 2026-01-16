import { motion } from "framer-motion";
import { GraduationCap, Server } from "lucide-react";

const Education = () => {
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
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Formación técnica sólida
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-muted-foreground max-w-3xl mx-auto text-center mb-12"
        >
          He estudiado Desarrollo de Aplicaciones Multiplataforma, con base en programación, 
          bases de datos y sistemas. Anteriormente me formé en sistemas microinformáticos y redes, 
          lo que me dio una visión completa del entorno técnico más allá del código.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Desarrollo de Aplicaciones Multiplataforma
            </h3>
            <p className="text-muted-foreground">
              Programación, bases de datos, desarrollo web y sistemas.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Server className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Sistemas Microinformáticos y Redes
            </h3>
            <p className="text-muted-foreground">
              Infraestructura, redes y administración de sistemas.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
