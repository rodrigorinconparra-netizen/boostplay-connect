import { motion } from "framer-motion";
import { Users, Settings, Key, UserPlus, Trophy, CalendarDays, Lock } from "lucide-react";

const Solution = () => {
  const features = [
    {
      category: "Comunidad",
      icon: Users,
      color: "bg-primary/10 text-primary",
      items: [
        "Agregar amigos",
        "Invitar jugadores a partidas",
        "Crear ligas y eliminatorias",
        "Publicaciones internas del club",
      ],
    },
    {
      category: "Gestión del club",
      icon: Settings,
      color: "bg-accent/10 text-accent",
      items: [
        "Panel de administrador completo",
        "Gestión de usuarios",
        "Reservas y horarios de pistas",
        "Configuración de precios y franjas",
      ],
    },
    {
      category: "Tecnología diferencial",
      icon: Key,
      color: "bg-green-500/10 text-green-600",
      items: [
        "Integración con cerraduras inteligentes",
        "Código único por reserva",
        "Acceso automático a la pista",
        "Automatización total del acceso",
      ],
    },
  ];

  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Una solución unificada
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Todo lo que un club necesita para gestionar su comunidad y
            operaciones en un solo lugar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-6 rounded-2xl bg-card shadow-card border border-border/50"
            >
              <div
                className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                {feature.category}
              </h3>
              <ul className="space-y-3">
                {feature.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
