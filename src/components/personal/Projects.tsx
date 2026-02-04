import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Lock, Users, Calendar, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import logoBoostplay from "@/assets/logo-boostplay.jpg";
import escudoCaleruela from "@/assets/escudo-caleruela.png";

const features = [
  {
    icon: Lock,
    title: "Cerraduras inteligentes",
    description: "Código único por reserva para acceso automático a las pistas",
  },
  {
    icon: Users,
    title: "Comunidad activa",
    description: "Amigos, partidas, ligas y publicaciones del club",
  },
  {
    icon: Calendar,
    title: "Gestión completa",
    description: "Reservas, usuarios, horarios y precios desde un panel centralizado",
  },
];

const municipalities = [
  {
    name: "Ayuntamiento de Caleruela",
    logo: escudoCaleruela,
  },
];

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
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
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

              <p className="text-muted-foreground">
                Una aplicación que permite automatizar y gestionar cualquier deporte: pádel, 
                gimnasios y otras instalaciones deportivas. Conecta a la comunidad y revoluciona 
                el acceso mediante cerraduras inteligentes.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="p-4 rounded-xl bg-muted/50 border border-border/50"
              >
                <feature.icon className="w-5 h-5 text-primary mb-2" />
                <h4 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Municipalities */}
          <div className="flex items-center gap-4 mb-8 p-4 rounded-xl bg-muted/30 border border-border/30">
            <Building2 className="w-5 h-5 text-muted-foreground shrink-0" />
            <span className="text-sm text-muted-foreground">Utilizado por:</span>
            <div className="flex items-center gap-3">
              {municipalities.map((municipality) => (
                <div
                  key={municipality.name}
                  className="flex items-center gap-2"
                  title={municipality.name}
                >
                  <img
                    src={municipality.logo}
                    alt={municipality.name}
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-xs text-muted-foreground hidden sm:inline">
                    {municipality.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Link to="/boostplay">
            <Button variant="hero" size="lg">
              Ver más sobre Boostplay
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
