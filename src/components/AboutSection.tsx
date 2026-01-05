import { motion } from "framer-motion";
import { CheckCircle2, Target, Lightbulb, Users } from "lucide-react";
import logo from "@/assets/growMore19_logo.png";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Focused on delivering real value and measurable results.",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "Embracing cutting-edge technologies to solve complex problems.",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Your success is our priority in every project we undertake.",
    color: "from-yellow-400 to-orange-500",
  },
];

const features = [
  "Agile development methodology",
  "24/7 dedicated support",
  "Transparent communication",
  "Scalable architecture",
  "Security-first approach",
  "Continuous innovation",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Background animated orbs */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          animate={{
            x: ["-20%", "20%", "-20%"],
            y: ["10%", "-10%", "10%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-yellow-400/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: ["20%", "-20%", "20%"],
            y: ["-10%", "10%", "-10%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-gradient font-semibold text-sm uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              Empowering Businesses Through <span className="text-gradient-accent">Technology</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At growMore19, we are a tech-driven company committed to providing
              scalable digital solutions that empower businesses to succeed in
              the modern digital landscape. Our team of experts combines
              creativity with technical excellence to deliver exceptional
              results.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              From startups to enterprises, we partner with organizations of all
              sizes to transform their digital presence and achieve sustainable
              growth through innovative technology solutions.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={20} className="text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Logo Display */}
            <div className="relative glass rounded-3xl p-8 lg:p-12">
              <div className="flex justify-center mb-10">
                <div className="relative">
                  <motion.div 
                    animate={{
                      opacity: [0.5, 0.8, 0.5],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 blur-2xl bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-yellow-400/30 rounded-full scale-150" 
                  />
                  <img
                    src={logo}
                    alt="growMore19"
                    className="relative w-32 h-32 lg:w-40 lg:h-40 animate-float"
                  />
                </div>
              </div>

              {/* Values */}
              <div className="space-y-6">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 glass p-4 rounded-xl"
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${value.color} flex items-center justify-center flex-shrink-0`}>
                      <value.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-foreground mb-1">
                        {value.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
