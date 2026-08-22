import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import cover from "../assets/cover.png";

function HeroSlider() {
  const images = [cover, cover, cover];
  const [index, setIndex] = useState(0);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 200]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.1]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative w-full min-h-screen md:min-h-[150vh] overflow-hidden bg-black">
      {/* BACKGROUND SLIDER */}
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          alt="Hero slide"
          style={{ y, scale }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      </AnimatePresence>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent z-10" />

      {/* CONTENT */}
      <div className="relative z-20 flex items-end min-h-screen md:min-h-[150vh]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="pb-20 pl-6 sm:pl-12 max-w-xl"
        >
          {/* Badge */}
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="inline-block text-[11px] sm:text-[14px] font-semibold
            text-white/80 border border-white/20 px-4 py-1 rounded-full mb-5"
          >
            Code by Abdul Rehman 💚
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-[42px] sm:text-[64px] font-bold text-white leading-tight"
          >
            All Clothing products.
          </motion.h1>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-[42px] sm:text-[64px] font-bold text-white leading-tight"
          >
            One place.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-white/70 text-[14px] sm:text-[18px] mt-5"
          >
            Shop all gadgets & clothing designed to make your work life easier.
            <br />
            <span className="text-white font-semibold">
              70% cash back guarantee!
            </span>
          </motion.p>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-7 py-3 rounded-full bg-white text-black font-semibold
            hover:bg-black hover:text-white transition-all duration-300"
          >
            Explore Collection
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSlider;
