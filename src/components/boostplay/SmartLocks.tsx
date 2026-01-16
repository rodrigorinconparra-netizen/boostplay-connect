import { motion } from "framer-motion";
import { Key, QrCode, Clock, Shield, Smartphone, Zap } from "lucide-react";

const SmartLocks = () => {
  const features = [
    {
      icon: QrCode,
      title: "Código único por reserva",
      description: "Cada reserva genera un código exclusivo que solo funciona en el horario asignado.",
    },
    {
      icon: Clock,
      title: "Acceso automático",
      description: "Los jugadores acceden a la pista sin necesidad de personal ni llaves físicas.",
    },
    {
      icon: Shield,
      title: "Seguridad total",
      description: "Control completo de quién accede, cuándo y a qué instalación.",
    },
    {
      icon: Smartphone,
      title: "Desde la app",
      description: "Los usuarios gestionan todo desde su móvil, sin complicaciones.",
    },
    {
      icon: Zap,
      title: "Instalación sencilla",
      description: "Compatible con cerraduras estándar, sin obras ni infraestructura compleja.",
    },
    {
      icon: Key,
      title: "Sin llaves físicas",
      description: "Elimina la gestión de llaves, copias y pérdidas definitivamente.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-green-500/5 to-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-600 font-medium mb-6">
            <Key className="w-4 h-4" />
            Tecnología diferencial
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cerraduras inteligentes integradas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            La característica que revoluciona la gestión de clubes: 
            automatiza el acceso a las pistas y elimina la dependencia de personal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-card shadow-card border border-green-500/20 hover:border-green-500/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartLocks;
