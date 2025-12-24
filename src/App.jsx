import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const App = () => {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className="bg-black text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }
        
        .serif {
          font-family: 'Playfair Display', serif;
        }
        
        .grain {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          opacity: 0.03;
          background-image: url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E');
          z-index: 9999;
        }
        
        .gold-line {
          background: linear-gradient(90deg, transparent, #D4AF37, transparent);
          height: 1px;
        }
      `}</style>

      <div className="grain" />

      {/* Loading Screen */}
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.5, delay: 2.5 }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <motion.h1
              className="serif text-6xl md:text-8xl text-amber-100 tracking-wider"
              initial={{ letterSpacing: '0.5em', opacity: 0 }}
              animate={{ letterSpacing: '0.2em', opacity: 1 }}
              transition={{ duration: 2 }}
            >
              MOCAMBO
            </motion.h1>
          </motion.div>
        </motion.div>
      )}

      {/* Hero Section */}
      <HeroSection />

      {/* Legacy Section */}
      <LegacySection />

      {/* Experience Section */}
      <ExperienceSection />

      {/* Bar Section */}
      <BarSection />

      {/* Atmosphere Gallery */}
      <AtmosphereSection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-black opacity-60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
          alt="Restaurant Interior"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 3.5 }}
        className="relative z-20 text-center px-4"
      >
        <motion.h1
          className="serif text-7xl md:text-9xl font-light text-amber-100 mb-6 tracking-wide"
          initial={{ letterSpacing: '0.3em' }}
          animate={{ letterSpacing: '0.15em' }}
          transition={{ duration: 2 }}
        >
          MOCAMBO
        </motion.h1>
        <div className="gold-line w-32 md:w-48 mx-auto mb-6" />
        <motion.p
          className="text-amber-200 text-lg md:text-xl tracking-widest font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1.5 }}
        >
          Since 1956. A Kolkata Institution.
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-amber-200 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-amber-200 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

const LegacySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const timeline = [
    { year: '1956', text: 'Founded on Park Street, Kolkata' },
    { year: '1960s', text: 'Became the meeting place for Kolkata\'s elite' },
    { year: '1980s', text: 'Welcomed international dignitaries and celebrities' },
    { year: 'Today', text: 'A living heritage, serving excellence across generations' }
  ];

  return (
    <section ref={ref} className="py-32 px-4 md:px-16 bg-gradient-to-b from-black via-stone-950 to-black">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 2 }}
        className="max-w-6xl mx-auto"
      >
        <motion.h2
          className="serif text-5xl md:text-7xl text-center text-amber-100 mb-4 font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5 }}
        >
          The Legacy
        </motion.h2>
        <div className="gold-line w-24 mx-auto mb-20" />

        <div className="space-y-32">
          {timeline.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} isInView={isInView} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const TimelineItem = ({ item, index, isInView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1.5, delay: index * 0.3 }}
      className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      <div className="flex-1 text-center md:text-left">
        <h3 className="serif text-6xl md:text-8xl text-amber-600 mb-4">{item.year}</h3>
        <p className="text-amber-200 text-lg md:text-xl font-light leading-relaxed">{item.text}</p>
      </div>
      <div className="w-32 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent hidden md:block" />
      <div className="flex-1" />
    </motion.div>
  );
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const dishes = [
    {
      name: 'Chicken À La Kiev',
      description: 'Our legendary signature dish since 1956',
      image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&q=80'
    },
    {
      name: 'Beef Stroganoff',
      description: 'Continental excellence in every bite',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80'
    },
    {
      name: 'Prawn Thermidor',
      description: 'Fresh, flavorful, unforgettable',
      image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800&q=80'
    }
  ];

  return (
    <section ref={ref} className="py-32 px-4 md:px-16 bg-black">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 2 }}
        className="max-w-7xl mx-auto"
      >
        <motion.h2
          className="serif text-5xl md:text-7xl text-center text-amber-100 mb-4 font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5 }}
        >
          The Experience
        </motion.h2>
        <div className="gold-line w-24 mx-auto mb-20" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {dishes.map((dish, index) => (
            <DishCard key={index} dish={dish} index={index} isInView={isInView} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const DishCard = ({ dish, index, isInView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.5, delay: index * 0.2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden mb-6 aspect-square">
        <motion.img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.8 }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"
          animate={{ opacity: isHovered ? 0.8 : 0.5 }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <h3 className="serif text-3xl text-amber-100 mb-3">{dish.name}</h3>
      <p className="text-amber-200 font-light leading-relaxed">{dish.description}</p>
    </motion.div>
  );
};

const BarSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const cocktails = [
    { name: 'Old Fashioned', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80' },
    { name: 'Whiskey Sour', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80' },
    { name: 'Martini', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80' },
    { name: 'Manhattan', image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&q=80' }
  ];

  return (
    <section ref={ref} className="py-32 bg-gradient-to-b from-black via-red-950 to-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 2 }}
        className="max-w-7xl mx-auto px-4 md:px-16"
      >
        <motion.h2
          className="serif text-5xl md:text-7xl text-center text-amber-100 mb-4 font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5 }}
        >
          The Bar
        </motion.h2>
        <div className="gold-line w-24 mx-auto mb-8" />
        <motion.p
          className="text-center text-amber-200 text-lg mb-20 font-light"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          Crafted classics. Timeless sophistication.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {cocktails.map((cocktail, index) => (
            <CocktailCard key={index} cocktail={cocktail} index={index} isInView={isInView} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const CocktailCard = ({ cocktail, index, isInView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.15 }}
      className="group"
    >
      <div className="relative overflow-hidden aspect-[3/4] mb-4">
        <img
          src={cocktail.image}
          alt={cocktail.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-60" />
      </div>
      <h3 className="serif text-xl md:text-2xl text-amber-100 text-center">{cocktail.name}</h3>
    </motion.div>
  );
};

const AtmosphereSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);

  return (
    <section ref={ref} className="py-32 px-4 md:px-16 bg-black">
      <motion.div className="max-w-7xl mx-auto">
        <motion.h2
          className="serif text-5xl md:text-7xl text-center text-amber-100 mb-4 font-light"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          The Atmosphere
        </motion.h2>
        <div className="gold-line w-24 mx-auto mb-20" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            className="relative overflow-hidden aspect-[4/3]"
            style={{ scale }}
          >
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80"
              alt="Restaurant Ambience"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-40" />
          </motion.div>

          <motion.div
            className="relative overflow-hidden aspect-[4/3]"
            style={{ scale }}
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80"
              alt="Dining Experience"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-40" />
          </motion.div>

          <motion.div
            className="relative overflow-hidden aspect-[4/3] md:col-span-2"
            style={{ scale }}
          >
            <img
              src="https://images.unsplash.com/photo-1515669097368-22e68427d265?w=1600&q=80"
              alt="Elegant Setting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-40" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 bg-black border-t border-amber-900">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.h3
          className="serif text-4xl md:text-5xl text-amber-100 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          MOCAMBO
        </motion.h3>
        <div className="gold-line w-16 mx-auto mb-6" />
        <p className="text-amber-200 font-light tracking-wider mb-2">
          25B, Park Street
        </p>
        <p className="text-amber-200 font-light tracking-wider">
          Kolkata, West Bengal
        </p>
        <p className="text-amber-600 text-sm mt-8 font-light">
          Est. 1956 — A Heritage of Excellence
        </p>
      </div>
    </footer>
  );
};

export default App;