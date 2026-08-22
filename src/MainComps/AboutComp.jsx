import { motion } from 'framer-motion';

/* 
  Animation Variants
  - sectionVariants: Staggers the two main columns (text left, visual right)
  - leftVariants: Staggers individual text elements inside the left column
  - childVariants: Fade + slide-up for text elements
  - imageVariants: Subtle scale + fade reveal for the right visual (scroll-triggered)
*/

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const leftVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.4,
      ease: 'easeOut',
    },
  },
};

export default function AboutComp() {
  return (
    <section className="bg-black py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main grid - animations trigger only on scroll into view (once) */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left Column - Text Content */}
          <motion.div variants={leftVariants} className="space-y-12">
            <motion.h2
              variants={childVariants}
              className="text-5xl lg:text-7xl font-bold text-white leading-tight"
            >
              Our Story
            </motion.h2>

            {/* Glowing divider line */}
            <motion.div
              variants={childVariants}
              className="w-64 h-1 bg-linear-to-r from-transparent via-blue-500 to-transparent rounded-full shadow-2xl shadow-blue-500/60"
            />

            <motion.p
              variants={childVariants}
              className="text-xl lg:text-2xl text-gray-300 leading-relaxed"
            >
              At ShopHub, we craft luxury fashion that stands the test of time — blending timeless elegance with modern sophistication.
            </motion.p>

            <motion.p
              variants={childVariants}
              className="text-lg text-gray-400 leading-relaxed max-w-2xl"
            >
              We source only the finest premium fabrics from around the world, working with trusted artisans and cutting-edge suppliers to ensure exceptional quality in every thread.
            </motion.p>

            <motion.p
              variants={childVariants}
              className="text-lg text-gray-400 leading-relaxed max-w-2xl"
            >
              Our state-of-the-art manufacturing combines precision technology with sustainable practices, delivering garments that are not only beautiful but responsibly made for the future.
            </motion.p>

            <motion.p
              variants={childVariants}
              className="text-lg text-gray-400 leading-relaxed max-w-2xl"
            >
              Every piece is a celebration of craftsmanship, designed to elevate your wardrobe with effortless luxury.
            </motion.p>
          </motion.div>

          {/* Right Column - Abstract Visual with Glassmorphism */}
          <motion.div
            variants={imageVariants}
            className="relative h-150 lg:h-200 rounded-3xl overflow-hidden"
          >
            {/* Base gradient background (placeholder for hero image) */}
            <div className="absolute inset-0 bg-linear-to-br from-gray-950 via-black to-gray-900" />

            {/* Subtle color overlay for depth */}
            <div className="absolute inset-0 bg-linear-to-tr from-blue-950/40 via-transparent to-purple-950/20" />

            {/* Glassmorphism overlay - luxury frosted effect */}
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-gray-800/50" />

            {/* Centered placeholder text (remove/replace with real <img> later) */}
            <div className="relative z-10 flex h-full items-center justify-center">
            <img className='object-cover object-bottom-left
             h-full' src="./src/assets/cover.png" alt="" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}