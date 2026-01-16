import { motion } from "framer-motion";
import { Code2, Rocket, Target } from "lucide-react";

const AboutMe = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Code2 className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Quién soy
            </h2>
          </div>

          <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-6">
            Desarrollador backend con mentalidad de producto
          </h3>

          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Soy programador especializado en backend con{" "}
            <span className="font-semibold text-foreground">Java y Spring Boot</span>,
            con experiencia en aplicaciones empresariales y sistemas de gestión.
            Me enfoco en crear soluciones robustas, escalables y bien
            estructuradas, cuidando tanto la lógica interna como el impacto real
            en el usuario final.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Además de desarrollar software, actualmente estoy construyendo{" "}
            <span className="font-semibold text-foreground">Boostplay</span>, una
            aplicación propia orientada a clubes deportivos, donde aplico tanto
            conocimientos técnicos como visión de negocio.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
        >
          <div className="p-6 rounded-2xl bg-gradient-card shadow-card border border-border/50">
            <Rocket className="w-8 h-8 text-primary mb-4" />
            <h4 className="font-semibold text-lg text-foreground mb-2">
              Mentalidad de producto
            </h4>
            <p className="text-muted-foreground">
              No solo escribo código, construyo soluciones que resuelven
              problemas reales de negocio.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-card shadow-card border border-border/50">
            <Target className="w-8 h-8 text-primary mb-4" />
            <h4 className="font-semibold text-lg text-foreground mb-2">
              Enfoque en escalabilidad
            </h4>
            <p className="text-muted-foreground">
              Arquitecturas limpias y mantenibles diseñadas para crecer con el
              negocio.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
