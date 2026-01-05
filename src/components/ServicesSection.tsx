import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Brain,
  Megaphone,
  Building2,
  Database,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications built with cutting-edge technologies for optimal performance and user experience.",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android devices.",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: Brain,
    title: "AI Solutions",
    description:
      "Intelligent automation and machine learning solutions that transform data into actionable insights and streamline operations.",
    color: "from-pink-400 to-pink-600",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Strategic digital marketing campaigns that increase visibility, drive engagement, and accelerate business growth.",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: Building2,
    title: "Enterprise Software",
    description:
      "Custom enterprise solutions designed to optimize workflows, enhance collaboration, and scale with your business.",
    color: "from-cyan-400 to-cyan-600",
  },
  {
    icon: Database,
    title: "ERP Solutions",
    description:
      "Comprehensive ERP systems that integrate all aspects of your business operations for maximum efficiency.",
    color: "from-green-400 to-green-600",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background animated orbs */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          animate={{
            x: ["0%", "50%", "0%"],
            y: ["0%", "30%", "0%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: ["0%", "-30%", "0%"],
            y: ["0%", "20%", "0%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gradient font-semibold text-sm uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Solutions That Drive <span className="text-gradient">Growth</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We offer comprehensive digital services to help your business thrive
            in today's competitive landscape.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group glass p-8 rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 relative overflow-hidden"
            >
              {/* Bottom gradient bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} origin-left`}
              />
              
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon
                  size={28}
                  className="text-white"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
