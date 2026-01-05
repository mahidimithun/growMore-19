import { motion } from "framer-motion";
import logo from "@/assets/growMore19_logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <button
              onClick={() => scrollToSection("#home")}
              className="flex items-center gap-3 group"
            >
              <img
                src={logo}
                alt="growMore19"
                className="w-10 h-10 transition-transform group-hover:scale-105"
              />
              <span className="font-display font-bold text-xl text-white">growMore19</span>
            </button>
            <p className="text-white/60 text-sm">
              © {currentYear} growMore19. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {["Home", "Services", "About", "Contact"].map((link) => (
              <button
                key={link}
                onClick={() => scrollToSection(`#${link.toLowerCase()}`)}
                className="text-white/60 hover:text-white transition-colors text-sm relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Tagline */}
          <div className="text-center md:text-right">
            <p className="text-white/60 text-sm">
              Building the future, one solution at a time.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
