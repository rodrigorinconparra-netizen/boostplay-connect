import { motion } from "framer-motion";

const PhoneMockup = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Experiencia móvil optimizada
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Boostplay está diseñada para funcionar perfectamente en cualquier dispositivo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          {/* Phone Frame */}
          <div className="relative">
            {/* Phone outer frame */}
            <div className="w-[280px] md:w-[320px] h-[580px] md:h-[650px] bg-foreground rounded-[3rem] p-3 shadow-elevated">
              {/* Phone inner bezel */}
              <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative">
                {/* Dynamic Island / Notch */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-foreground rounded-full z-10" />
                
                {/* Screen content - iframe */}
                <div className="w-full h-full pt-10 pb-2">
                  <iframe
                    src="https://boostplay.es"
                    title="Boostplay App"
                    className="w-full h-full rounded-b-[2rem] border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            
            {/* Side button (power) */}
            <div className="absolute top-28 -right-1 w-1 h-12 bg-foreground rounded-r-lg" />
            
            {/* Side buttons (volume) */}
            <div className="absolute top-24 -left-1 w-1 h-8 bg-foreground rounded-l-lg" />
            <div className="absolute top-36 -left-1 w-1 h-8 bg-foreground rounded-l-lg" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhoneMockup;
