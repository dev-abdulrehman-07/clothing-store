'use client';

import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaLinkedinIn 
} from 'react-icons/fa';
import { 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcPaypal, 
  FaCcApplePay 
} from 'react-icons/fa';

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

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="bg-black text-gray-300"
    >
      <div className="max-w-7xl bg-black px-6 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12"
        >
          {/* About + Social */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-3xl font-bold text-white">ShopHub</h2>
            <p className="text-gray-400 leading-relaxed">
              Your ultimate destination for premium products, fast shipping, and exceptional customer service.
            </p>
            <div className="flex space-x-5">
              <motion.a
                href="#"
                whileHover={{ scale: 1.25, rotate: 8 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-[#1877F2] transition-colors duration-300"
              >
                <FaFacebookF size={24} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.25, rotate: 8 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-[#1DA1F2] transition-colors duration-300"
              >
                <FaTwitter size={24} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.25, rotate: 8 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-[#E4405F] transition-colors duration-300"
              >
                <FaInstagram size={24} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.25, rotate: 8 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-red-600 transition-colors duration-300"
              >
                <FaYoutube size={24} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.25, rotate: 8 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-[#0077B5] transition-colors duration-300"
              >
                <FaLinkedinIn size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="text-xl font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Shop', 'New Arrivals', 'Best Sellers', 'Sale'].map((link) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 10 }}
                  className="transition-colors duration-300 hover:text-white"
                >
                  <a href="#">{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Customer Support */}
          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="text-xl font-semibold text-white">Support</h3>
            <ul className="space-y-3">
              {['Contact Us', 'FAQ', 'Shipping Info', 'Returns', 'Order Tracking'].map((link) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 10 }}
                  className="transition-colors duration-300 hover:text-white"
                >
                  <a href="#">{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* My Account */}
          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="text-xl font-semibold text-white">My Account</h3>
            <ul className="space-y-3">
              {['Sign In', 'View Cart', 'My Wishlist', 'Order History', 'Privacy Policy'].map((link) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 10 }}
                  className="transition-colors duration-300 hover:text-white"
                >
                  <a href="#">{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold text-white">Stay Updated</h3>
            <p className="text-gray-400">Subscribe for exclusive offers and new arrivals.</p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl bg-gray-800/50 border border-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-7 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-blue-600/20"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ShopHub. All rights reserved.
          </p>
          <div className="flex items-center space-x-8">
            {[FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcApplePay].map((Icon, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.15, y: -4 }}
                className="text-4xl text-gray-500"
              >
                <Icon />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}