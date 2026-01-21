import { motion } from "framer-motion";

const technologies = {
  frontend: [
    { name: "Angular", color: "bg-red-500/10 text-red-600" },
    { name: "TypeScript", color: "bg-blue-500/10 text-blue-600" },
    { name: "HTML", color: "bg-orange-500/10 text-orange-600" },
    { name: "SCSS", color: "bg-pink-500/10 text-pink-600" },
    { name: "PWA", color: "bg-purple-500/10 text-purple-600" },
  ],
  mobile: [
    { name: "Capacitor", color: "bg-cyan-500/10 text-cyan-600" },
    { name: "iOS", color: "bg-gray-500/10 text-gray-600" },
    { name: "Android", color: "bg-green-500/10 text-green-600" },
  ],
  backend: [
    { name: "Spring Boot", color: "bg-green-600/10 text-green-700" },
    { name: "Java", color: "bg-orange-600/10 text-orange-700" },
    { name: "Spring Security", color: "bg-green-500/10 text-green-600" },
    { name: "JWT", color: "bg-yellow-500/10 text-yellow-700" },
    { name: "JPA/Hibernate", color: "bg-amber-500/10 text-amber-700" },
    { name: "REST API", color: "bg-indigo-500/10 text-indigo-600" },
  ],
  services: [
    { name: "Stripe API", color: "bg-violet-500/10 text-violet-600" },
    { name: "Firebase", color: "bg-amber-500/10 text-amber-600" },
  ],
  devops: [
    { name: "Docker", color: "bg-sky-500/10 text-sky-600" },
    { name: "Docker Compose", color: "bg-sky-600/10 text-sky-700" },
    { name: "Maven", color: "bg-red-600/10 text-red-700" },
    { name: "Node.js", color: "bg-green-500/10 text-green-600" },
    { name: "npm", color: "bg-red-500/10 text-red-600" },
  ],
};

const categories = [
  { key: "frontend", label: "Frontend" },
  { key: "mobile", label: "Mobile" },
  { key: "backend", label: "Backend" },
  { key: "services", label: "Servicios" },
  { key: "devops", label: "DevOps & Build" },
];

const BoostplayTechStack = () => {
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
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Stack tecnológico
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Boostplay está construido con tecnologías modernas y robustas para ofrecer
            la mejor experiencia en web, móvil y backend.
          </p>
        </motion.div>

        <div className="space-y-8">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                {category.label}
              </h3>
              <div className="flex flex-wrap gap-3">
                {technologies[category.key as keyof typeof technologies].map((tech, index) => (
                  <motion.span
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: catIndex * 0.1 + index * 0.05 }}
                    className={`px-4 py-2 rounded-full font-medium text-sm ${tech.color} border border-current/10`}
                  >
                    {tech.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BoostplayTechStack;
