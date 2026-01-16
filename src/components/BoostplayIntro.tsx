import { motion } from "framer-motion";
import logo from "@/assets/logo-boostplay.jpg";

const BoostplayIntro = () => {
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
          <div className="flex items-center justify-center gap-4 mb-6">
            <img
              src={logo}
              alt="Boostplay Logo"
              className="w-16 h-16 rounded-2xl shadow-card"
            />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Boostplay
            </h2>
          </div>
          <p className="text-xl md:text-2xl font-medium text-foreground mb-4">
            La app que conecta a los clubes con su comunidad
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Boostplay es una aplicación diseñada para clubes de pádel que
            quieren mantener a su comunidad activa, organizada y conectada,
            mientras automatizan la gestión diaria de sus instalaciones.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BoostplayIntro;
