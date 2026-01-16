import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import escudoCaleruela from "@/assets/escudo-caleruela.png";

const Municipalities = () => {
  const municipalities = [
    {
      name: "Ayuntamiento de Caleruela",
      logo: escudoCaleruela,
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
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-6">
            <Building2 className="w-4 h-4" />
            Instituciones que confían en nosotros
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ayuntamientos que utilizan Boostplay
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Instituciones públicas que han digitalizado la gestión de sus instalaciones deportivas con nuestra plataforma.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          {municipalities.map((municipality, index) => (
            <motion.div
              key={municipality.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center p-8 rounded-2xl bg-card shadow-card border border-border/50 hover:shadow-elevated transition-shadow"
            >
              <img
                src={municipality.logo}
                alt={municipality.name}
                className="w-24 h-auto mb-4 object-contain"
              />
              <span className="text-sm font-medium text-foreground text-center">
                {municipality.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Municipalities;
