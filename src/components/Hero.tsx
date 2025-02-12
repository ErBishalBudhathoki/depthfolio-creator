
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 h1-gradient font-mono">
            Creative Developer
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Building beautiful digital experiences with code and creativity
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity">
            View Projects
          </button>
        </motion.div>
      </div>
    </section>
  );
}
