'use client';

import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiShoppingBag } from 'react-icons/fi';
import { FaGoogle, FaApple } from 'react-icons/fa';
import { useState } from 'react';
import Header from '../MainComps/Nav';
import Footer from '../MainComps/Footer';
import Sponsor from '../MainComps/Sponsor';
import ProductionSection from '../MainComps/Production';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <>
    <Header></Header>
    <div className="min-h-screen pt-15 mt-0 bg-black flex items-center justify-center relative overflow-hidden">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-900/20 via-black to-gray-900/30" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md px-8 py-12"
      >
        {/* Logo + Title */}
        <motion.div variants={itemVariants} className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-6">
            <img className='h-30 rounded-2xl' src="./src/assets/logo.png" alt="" />
          </div>
          <h2 className="text-2xl font-semibold text-white">Welcome Back</h2>
          <p className="text-gray-400 mt-2">Sign in to continue shopping</p>
        </motion.div>

        {/* Login Card with Glass Effect */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-900/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-800 p-8"
        >
          <form className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-5 py-4 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-4 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-blue-500/50"
                />
                <span className="text-gray-400 text-sm">Remember me</span>
              </label>
              <a href="#" className="text-blue-400 text-sm hover:text-blue-300 transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-xl shadow-blue-500/30 transition-all duration-300"
            >
              Sign In
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-gray-700" />
            <span className="px-4 text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-700" />
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 py-3.5 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-xl text-white font-medium transition-all duration-300"
            >
              <FaGoogle size={20} className="text-red-500" />
              Google
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 py-3.5 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-xl text-white font-medium transition-all duration-300"
            >
              <FaApple size={22} />
              Apple
            </motion.button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center mt-8 text-gray-400">
            Don't have an account?{' '}
            <a href="#" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Sign up
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
    <ProductionSection/>
    <Sponsor></Sponsor>
    <Footer/>
    </>
  );
}