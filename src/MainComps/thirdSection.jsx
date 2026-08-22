import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

function EmailSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // cursor glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e) {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }

  const bgX = useTransform(mouseX, (v) => v - 200);
  const bgY = useTransform(mouseY, (v) => v - 200);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1600);
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative py-32 overflow-hidden bg-black rounded-t-[70px]"
    >
      {/* CURSOR FOLLOW GLOW */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute top-0 left-0 w-[400px] h-[400px]
        bg-white/10 rounded-full blur-[140px]"
      />

      {/* CONTENT */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.18 } },
        }}
        className="relative max-w-4xl mx-auto text-center px-6"
      >
        {/* TITLE */}
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          className="text-4xl md:text-5xl font-bold text-white mb-6"
        >
          Stay Updated ✨
        </motion.h2>

        {/* DESC */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          className="text-white/80 max-w-xl mx-auto mb-12 text-lg"
        >
          Premium drops, exclusive launches & secret offers.
        </motion.p>

        {/* FORM / SUCCESS */}
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mx-auto max-w-xl bg-white/5 backdrop-blur-xl
              border border-white/10 rounded-full p-2
              flex flex-col sm:flex-row items-center gap-3 shadow-2xl"
            >
              <input
                required
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-transparent text-white
                placeholder:text-white/40 outline-none rounded-full"
              />

              {/* BUTTON */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-8 py-4 rounded-full bg-white
                text-black font-semibold min-w-[140px]"
              >
                {loading ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="inline-block w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                  />
                ) : (
                  "Subscribe"
                )}
              </motion.button>
            </motion.form>
          ) : (
            // SUCCESS STATE
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              {/* CHECK ICON */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-white
                flex items-center justify-center text-black text-3xl"
              >
                ✓
              </motion.div>

              <p className="text-white text-lg font-medium">
                You’re in! Welcome to the inner circle 🖤
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-white/50 mt-8 text-sm">
          No spam. Unsubscribe anytime.
        </p>
      </motion.div>
    </section>
  );
}

export default EmailSection;
