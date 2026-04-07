import { motion, useScroll, useTransform } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { heroContent, highlights } from '../data';

function Hero() {
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 300], [0, -90]);

  // Premium gold video backgrounds
  const goldVideos = [
    "https://www.pexels.com/download/video/10835737/"
  ];

  // Real gold jewelry images
  const goldJewelryImages = {
    main: "https://images.pexels.com/photos/10323341/pexels-photo-10323341.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80",
    necklace: "https://images.pexels.com/photos/1940946/pexels-photo-1940946.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80",
    ring: "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dwa0e3f2e8/homepage/shopByCategory/earrings-25-11-25.jpg"
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden text-white min-h-screen flex items-center"
    >
      {/* Background Video Container */}
      <div className="absolute inset-0">
        <video
          src={goldVideos[0]}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          style={{ 
            filter: 'brightness(0.7) contrast(1.1)',
            objectFit: 'cover'
          }}
        />
        <div className="absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,215,0,0.15),transparent_70%)]" />
      </div>

      {/* Parallax gradient layer */}
      <motion.div
        style={{ y: parallax }}
        className="absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
        <div className="grid gap-10 lg:gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          {/* Left Column - Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-5 sm:space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/70 bg-black/30 backdrop-blur-md px-4 py-2 text-xs uppercase tracking-[0.3em] font-medium"
              style={{ color: '#FFD700' }}
            >
              ✨ CRAFTED IN GOLD. CERTIFIED FOR TRUST.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight"
            >
              {heroContent.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-2xl text-base sm:text-lg text-white/90 leading-relaxed"
            >
              {heroContent.subheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href="#collection"
                className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FDB931] px-6 sm:px-8 py-3 sm:py-4 text-white font-semibold shadow-lg shadow-black/40 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-xl overflow-hidden"
              >
                <span className="relative z-10">Explore Collection</span>
                <span className="relative z-10 text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#FDB931] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a
                href="https://wa.me/918888812345"
                className="inline-flex items-center gap-3 rounded-full border-2 border-amber-400/70 bg-black/30 backdrop-blur-md px-6 sm:px-8 py-3 sm:py-4 text-white font-medium transition-all duration-300 hover:bg-amber-400/20 hover:border-amber-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="text-xl sm:text-2xl text-amber-400" />
                WhatsApp Now
              </a>
            </motion.div>

            {/* Stats/Highlights Grid */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 sm:pt-8"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                  className="rounded-2xl border border-amber-400/30 bg-black/30 backdrop-blur-md px-3 py-4 sm:px-4 sm:py-5 text-center transition-all duration-300 hover:bg-black/40 hover:border-amber-400/60 hover:scale-105"
                >
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                    {item.value}
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 mt-1">{item.label}</p>
                </motion.div>
              ))}
            </motion.div> */}
          </motion.div>

          {/* Right Column - Gold Jewelry Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
            className="relative w-full mt-8 lg:mt-0"
          >
            {/* Decorative gold glow effects */}
            <div className="absolute -left-8 -top-8 w-40 h-40 rounded-full bg-amber-500/20 blur-3xl animate-pulse" />
            <div className="absolute -right-8 bottom-12 w-40 h-40 rounded-full bg-amber-600/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            
            {/* Main Card */}
            
            {/* Floating gold dust particles effect */}
            <div className="absolute -bottom-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 border border-amber-400/30 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
            <div className="absolute -top-4 -left-4 w-12 h-12 sm:w-16 sm:h-16 border border-amber-400/30 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '1s' }} />
          </motion.div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
       
      </motion.div>

      {/* Optional: Second gold video as subtle overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10 mix-blend-overlay">
        <video
          src={goldVideos[1]}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

export default Hero;