import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import logoBoostplay from "@/assets/logo-boostplay.jpg";

const Projects = () => {
  return (
    <section id="proyectos" className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Proyectos propios: cuando el código es solo el principio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Además del trabajo para terceros, desarrollo proyectos propios donde aplico 
            no solo programación, sino diseño de producto, toma de decisiones técnicas 
            y visión a largo plazo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-card rounded-2xl p-8 shadow-elevated border border-border"
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 shadow-card">
              <img
                src={logoBoostplay}
                alt="Boostplay Logo"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-2xl font-bold text-foreground">Boostplay</h3>
                <div className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-medium flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  Proyecto destacado
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                Boostplay es una aplicación creada para clubes de pádel que conecta comunidad, 
                gestión y tecnología, incluyendo reservas, administración y control de accesos 
                mediante cerraduras inteligentes.
              </p>

              <Link to="/boostplay">
                <Button variant="hero" size="lg">
                  Ver más sobre Boostplay
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
