import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "19growmore@gmail.com",
      subDetails: "",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+880 1308230872",
      subDetails: "",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: MapPin,
      title: "Location",
      details: "Bashundhara R/A, Dhaka-1229",
      subDetails: "Dhaka, Bangladesh",
      color: "from-pink-400 to-pink-600",
    },
    // {
    //   icon: Clock,
    //   title: "Working Hours",
    //   details: "Mon - Fri: 9:00 AM - 6:00 PM",
    //   subDetails: "Sat: 10:00 AM - 2:00 PM",
    //   color: "from-yellow-400 to-orange-500",
    // },
  ];

  return (
    <section id="contact" className="py-24 gradient-dark relative overflow-hidden">
      {/* Background animated orbs */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          animate={{
            x: ["-10%", "30%", "-10%"],
            y: ["0%", "20%", "0%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: ["10%", "-20%", "10%"],
            y: ["0%", "-15%", "0%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: ["0%", "20%", "0%"],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-yellow-400/15 rounded-full blur-[80px]"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gradient font-semibold text-sm uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
            Let's <span className="text-gradient-accent">Connect</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear from you. Reach out to us
            through any of the channels below.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-dark rounded-2xl p-6 text-center group cursor-pointer"
            >
              <div className={`w-14 h-14 bg-gradient-to-r ${info.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <info.icon size={24} className="text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-2">
                {info.title}
              </h3>
              <p className="text-white/70 text-sm">{info.details}</p>
              <p className="text-white/70 text-sm">{info.subDetails}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-white/70 mb-4">
            Ready to start your project?
          </p>
          <motion.a
            href="mailto:19growmore@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 gradient-accent text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-glow-accent"
          >
            <Mail size={20} />
            Send Us an Email
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
