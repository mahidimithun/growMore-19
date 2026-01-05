import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-coding.png";
import { useState, useEffect } from "react";

const HeroSection = () => {
  // Typewriter effect for "Scalable Technology"
  const scalableText = "Scalable Technology";
  const [displayText, setDisplayText] = useState("");
  // const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
  if (displayText.length < scalableText.length) {
    const timeout = setTimeout(() => {
      setDisplayText(
        scalableText.slice(0, displayText.length + 1)
      );
    }, 100); // typing speed

    return () => clearTimeout(timeout);
  }
}, [displayText]);


  // useEffect(() => {
  //   const typeSpeed = isDeleting ? 50 : 100;
  //   const pauseTime = isDeleting ? 500 : 2000;

  //   if (!isDeleting && displayText === scalableText) {
  //     const timeout = setTimeout(() => setIsDeleting(true), pauseTime);
  //     return () => clearTimeout(timeout);
  //   }

  //   if (isDeleting && displayText === "") {
  //     const timeout = setTimeout(() => setIsDeleting(false), pauseTime);
  //     return () => clearTimeout(timeout);
  //   }

  //   const timeout = setTimeout(() => {
  //     setDisplayText((prev) =>
  //       isDeleting
  //         ? prev.slice(0, -1)
  //         : scalableText.slice(0, prev.length + 1)
  //     );
  //   }, typeSpeed);

  //   return () => clearTimeout(timeout);
  // }, [displayText, isDeleting]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Text animation variants for word-by-word animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 40, rotateX: -20 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-20 bg-background"
    >
      {/* Animated Colorful Light Orbs - Continuously Moving */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {/* Blue orb - Large floating */}
        <motion.div
          animate={{
            x: ["-10%", "80%", "-10%"],
            y: ["5%", "40%", "5%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px]"
        />
        
        {/* Purple orb - Diagonal movement */}
        <motion.div
          animate={{
            x: ["80%", "10%", "80%"],
            y: ["60%", "10%", "60%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-[500px] h-[500px] bg-purple-500/25 rounded-full blur-[100px]"
        />
        
        {/* Yellow orb - Bottom floating */}
        <motion.div
          animate={{
            x: ["30%", "70%", "30%"],
            y: ["70%", "50%", "70%"],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-[400px] h-[400px] bg-yellow-400/15 rounded-full blur-[100px]"
        />
        
        {/* Pink orb - Top right */}
        <motion.div
          animate={{
            x: ["70%", "40%", "70%"],
            y: ["20%", "50%", "20%"],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-[350px] h-[350px] bg-pink-400/20 rounded-full blur-[100px]"
        />

        {/* Cyan orb - Small accent */}
        <motion.div
          animate={{
            x: ["20%", "60%", "20%"],
            y: ["30%", "60%", "30%"],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-[250px] h-[250px] bg-cyan-400/25 rounded-full blur-[80px]"
        />
      </div>

      {/* Main Content - Split Layout */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles size={16} className="text-primary" />
              </motion.span>
              <span className="text-foreground">Innovating Digital Solutions</span>
            </motion.div>

            {/* Animated Heading - Word by Word */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6"
            >
              <motion.span variants={wordVariants} className="inline-block mr-3">
                Transform
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block">
                Your
              </motion.span>
              <br className="hidden sm:block" />
              <motion.span variants={wordVariants} className="inline-block mr-3">
                Business
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block">
                with
              </motion.span>
              <br className="hidden sm:block" />
              <motion.span
                variants={wordVariants}
                className="relative inline-block"
              >
                <span className="text-gradient">
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle"
                  />
                </span>
                
                {/* Colorful moving lights below the text */}
                <div className="absolute -bottom-3 left-0 right-0 h-2 overflow-hidden">
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute w-1/4 h-full bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full blur-sm"
                  />
                  <motion.div
                    animate={{ x: ["200%", "-100%"] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute w-1/4 h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full blur-sm"
                  />
                  <motion.div
                    animate={{ x: ["-50%", "150%"] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 0.5,
                    }}
                    className="absolute w-1/4 h-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full blur-sm"
                  />
                  <motion.div
                    animate={{ x: ["150%", "-50%"] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 0.3,
                    }}
                    className="absolute w-1/4 h-full bg-gradient-to-r from-transparent via-pink-400 to-transparent rounded-full blur-sm"
                  />
                </div>
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1, ease: "easeOut" }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8"
            >
              We build cutting-edge web, mobile, and AI solutions that drive
              growth and empower businesses to thrive in the digital age.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection("#contact")}
                className="gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center gap-2 group"
              >
                Start Your Project
                <ArrowRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection("#services")}
                className="glass text-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg"
              >
                Explore Services
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4, ease: "easeOut" }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6"
            >
              {[
                { value: "100+", label: "Projects" },
                { value: "35+", label: "Clients" },
                { value: "4+", label: "Years" },
                { value: "100%", label: "Satisfaction" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center lg:text-left cursor-default"
                >
                  <div className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Hero Image with Animated Border Lights */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative order-1 lg:order-2"
          >
            {/* Animated light border container */}
            <div className="relative">
              {/* Moving light effects around the border */}
              <div className="absolute -inset-2 rounded-3xl overflow-hidden">
                {/* Top edge - moving right */}
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute top-0 left-0 w-1/3 h-1.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                />
                
                {/* Right edge - moving down */}
                <motion.div
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.75,
                  }}
                  className="absolute top-0 right-0 w-1.5 h-1/3 bg-gradient-to-b from-transparent via-purple-500 to-transparent"
                />
                
                {/* Bottom edge - moving left */}
                <motion.div
                  animate={{ x: ["200%", "-100%"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1.5,
                  }}
                  className="absolute bottom-0 right-0 w-1/3 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
                />
                
                {/* Left edge - moving up */}
                <motion.div
                  animate={{ y: ["200%", "-100%"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 2.25,
                  }}
                  className="absolute bottom-0 left-0 w-1.5 h-1/3 bg-gradient-to-b from-transparent via-pink-400 to-transparent"
                />

                {/* Corner glow effects */}
                <motion.div
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-0 left-0 w-10 h-10 bg-blue-400/60 rounded-full blur-lg"
                />
                <motion.div
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="absolute top-0 right-0 w-10 h-10 bg-purple-500/60 rounded-full blur-lg"
                />
                <motion.div
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute bottom-0 right-0 w-10 h-10 bg-yellow-400/60 rounded-full blur-lg"
                />
                <motion.div
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }}
                  className="absolute bottom-0 left-0 w-10 h-10 bg-pink-400/60 rounded-full blur-lg"
                />
              </div>

              {/* Glowing background behind image */}
              <motion.div
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-yellow-400/20 rounded-3xl blur-2xl"
              />
              
              {/* Main image container */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative glass rounded-2xl p-2 overflow-hidden"
              >
                <img
                  src={heroImage}
                  alt="Technology and Innovation"
                  className="w-full h-auto rounded-xl"
                />
                
                {/* Floating overlay elements */}
                {/* <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-4 right-4 glass px-3 py-2 rounded-lg"
                >
                  <span className="text-sm font-semibold text-gradient">AI Solutions</span>
                </motion.div> */}
                <motion.div
  animate={{
    y: [0, -6, 0], // smaller movement for mobile
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="
    absolute 
    top-2 right-2 
    sm:top-4 sm:right-4
    glass 
    px-2 py-1 
    sm:px-3 sm:py-2
    rounded-md 
    sm:rounded-lg
  "
>
  <span className="
    text-xs 
    sm:text-sm 
    font-semibold 
    text-gradient
  ">
    AI Solutions
  </span>
</motion.div>

                
                {/* <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="absolute bottom-4 left-4 glass px-3 py-2 rounded-lg"
                >
                  <span className="text-sm font-semibold text-gradient-accent">Software Solutions</span>
                </motion.div> */}
                <motion.div
  animate={{
    y: [0, -5, 0],
  }}
  transition={{
    duration: 3.5,
    repeat: Infinity,
    ease: "easeInOut",
    delay: 0.5,
  }}
  className="
    absolute 
    bottom-2 left-2 
    sm:bottom-4 sm:left-4
    glass 
    px-2 py-1 
    sm:px-3 sm:py-2
    rounded-md 
    sm:rounded-lg
  "
>
  <span className="
    text-xs 
    sm:text-sm 
    font-semibold 
    text-gradient-accent
  ">
    Software Solutions
  </span>
</motion.div>

              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
