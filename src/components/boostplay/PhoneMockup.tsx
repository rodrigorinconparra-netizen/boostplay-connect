import { motion } from "framer-motion";
import { useState } from "react";
import { Smartphone, Tablet, Laptop, Apple, Globe, Mail, Lock, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

type DeviceType = "phone" | "tablet" | "laptop";

const PhoneMockup = () => {
  const [activeDevice, setActiveDevice] = useState<DeviceType>("phone");

  const deviceConfig = {
    phone: {
      width: "w-[280px] md:w-[320px]",
      height: "h-[560px] md:h-[640px]",
      screenWidth: 264, // actual screen width inside frame (w - 16px padding)
      screenHeight: 520, // actual screen height (h - 40px for notch area)
      borderRadius: "rounded-[2.5rem]",
      innerRadius: "rounded-[2rem]",
      notch: true,
      iframeWidth: 375,
      iframeHeight: 812,
    },
    tablet: {
      width: "w-[420px] md:w-[500px]",
      height: "h-[560px] md:h-[670px]",
      screenWidth: 468, // actual screen width
      screenHeight: 630, // actual screen height
      borderRadius: "rounded-[1.5rem]",
      innerRadius: "rounded-[1.2rem]",
      notch: false,
      iframeWidth: 768,
      iframeHeight: 1024,
    },
    laptop: {
      width: "w-[580px] md:w-[720px]",
      height: "h-[360px] md:h-[450px]",
      screenWidth: 688, // actual screen width
      screenHeight: 418, // actual screen height
      borderRadius: "rounded-t-lg",
      innerRadius: "rounded-t-md",
      notch: false,
      iframeWidth: 1280,
      iframeHeight: 800,
    },
  };

  const config = deviceConfig[activeDevice];
  
  // Calculate scale to fit iframe perfectly within the screen area
  const getScale = () => {
    const scaleX = config.screenWidth / config.iframeWidth;
    const scaleY = config.screenHeight / config.iframeHeight;
    return Math.min(scaleX, scaleY);
  };
  
  const scale = getScale();
  const scaledWidth = config.iframeWidth * scale;
  const scaledHeight = config.iframeHeight * scale;

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Experiencia optimizada en todos los dispositivos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Boostplay está diseñada para funcionar perfectamente en cualquier dispositivo.
          </p>
        </motion.div>

        {/* Device Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center gap-2 mb-8"
        >
          <Button
            variant={activeDevice === "phone" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveDevice("phone")}
            className="flex items-center gap-2"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Móvil</span>
          </Button>
          <Button
            variant={activeDevice === "tablet" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveDevice("tablet")}
            className="flex items-center gap-2"
          >
            <Tablet className="w-4 h-4" />
            <span className="hidden sm:inline">Tablet</span>
          </Button>
          <Button
            variant={activeDevice === "laptop" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveDevice("laptop")}
            className="flex items-center gap-2"
          >
            <Laptop className="w-4 h-4" />
            <span className="hidden sm:inline">Portátil</span>
          </Button>
        </motion.div>

        {/* Demo Credentials + Device */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col lg:flex-row items-center justify-center gap-8 pb-4"
        >
          {/* Demo Credentials Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-muted/50 border border-border rounded-2xl p-6 max-w-xs w-full"
          >
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Acceso Demo</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Inicia sesión con estas credenciales para explorar todas las funcionalidades:
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-background rounded-lg px-4 py-3 border border-border">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-mono text-foreground select-all">demo@boostplay.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-background rounded-lg px-4 py-3 border border-border">
                <Lock className="w-4 h-4 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Contraseña</p>
                  <p className="text-sm font-mono text-foreground select-all">demoboostplay</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Device Frame */}
          <motion.div
            key={activeDevice}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative flex-shrink-0"
          >
            {activeDevice === "laptop" ? (
              /* Laptop Frame */
              <div className="flex flex-col items-center">
                <div className={`${config.width} ${config.height} bg-foreground ${config.borderRadius} p-2 shadow-elevated`}>
                  <div className={`w-full h-full bg-background ${config.innerRadius} overflow-hidden relative flex items-center justify-center`}>
                    {/* Camera */}
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground/50 rounded-full z-10" />
                    <div 
                      className="overflow-hidden"
                      style={{
                        width: scaledWidth,
                        height: scaledHeight,
                      }}
                    >
                      <iframe 
                        src="https://www.boostplay4.es" 
                        title="Boostplay App"
                        className="border-0 origin-top-left"
                        style={{
                          width: config.iframeWidth,
                          height: config.iframeHeight,
                          transform: `scale(${scale})`,
                        }}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                {/* Laptop Base */}
                <div className="w-[110%] h-4 bg-foreground rounded-b-lg shadow-lg" />
              </div>
            ) : (
              /* Phone/Tablet Frame */
              <div className={`${config.width} ${config.height} bg-foreground ${config.borderRadius} p-2 shadow-elevated`}>
                <div className={`w-full h-full bg-background ${config.innerRadius} overflow-hidden relative flex flex-col`}>
                  {/* Dynamic Island / Notch for phone */}
                  {config.notch && (
                    <div className="flex-shrink-0 h-6 flex items-center justify-center">
                      <div className="w-20 h-5 bg-foreground rounded-full" />
                    </div>
                  )}
                  {/* Camera for tablet */}
                  {activeDevice === "tablet" && (
                    <div className="flex-shrink-0 h-4 flex items-center justify-center">
                      <div className="w-2 h-2 bg-foreground/50 rounded-full" />
                    </div>
                  )}
                  
                  <div className="flex-1 flex items-center justify-center overflow-hidden">
                    <div 
                      className="overflow-hidden"
                      style={{
                        width: scaledWidth,
                        height: scaledHeight,
                      }}
                    >
                      <iframe
                        src="https://www.boostplay4.es"
                        title="Boostplay App"
                        className="border-0 origin-top-left"
                        style={{
                          width: config.iframeWidth,
                          height: config.iframeHeight,
                          transform: `scale(${scale})`,
                        }}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Side buttons for phone */}
            {activeDevice === "phone" && (
              <>
                <div className="absolute top-24 -right-1 w-1 h-10 bg-foreground rounded-r-lg" />
                <div className="absolute top-20 -left-1 w-1 h-6 bg-foreground rounded-l-lg" />
                <div className="absolute top-28 -left-1 w-1 h-6 bg-foreground rounded-l-lg" />
              </>
            )}
          </motion.div>
        </motion.div>

        {/* Download Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mt-10"
        >
          <a
            href="https://apps.apple.com/es/app/boostplay/id6608970498"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-foreground text-background px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Apple className="w-6 h-6" />
            <div className="text-left">
              <p className="text-xs opacity-80">Disponible en</p>
              <p className="font-semibold">App Store</p>
            </div>
          </a>
          
          <a
            href="https://play.google.com/store/apps/details?id=app.vercel.boostplay"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-foreground text-background px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 9.99l-2.302 2.302-8.634-8.634z"/>
            </svg>
            <div className="text-left">
              <p className="text-xs opacity-80">Disponible en</p>
              <p className="font-semibold">Google Play</p>
            </div>
          </a>
          
          <a
            href="https://boostplay.es"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Globe className="w-6 h-6" />
            <div className="text-left">
              <p className="text-xs opacity-80">Accede desde</p>
              <p className="font-semibold">Web</p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PhoneMockup;
