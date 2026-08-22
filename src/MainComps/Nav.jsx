// import { useState } from "react";

// function Header() {
//     const [open, setOpen] = useState(false);

//     return (
//         <>
//             {/* Header */}
//             <div className="bg-black h-16 w-full flex items-center justify-between gap-0 px-4 sm:px-15">

//                 {/* Logo */}
//                 <img
//                     className="h-full pr-10 animate-pulse"
//                     src="/src/assets/Logo.png"
//                     alt="Logo"
//                 />

//                 {/* Search (Desktop Only) */}
//                 <div className="hidden sm:flex pb-1.3 items-center w-64 md:w-[40%] hover:animate-pulse">
//                     <div className="hidden sm:flex items-center w-64 md:w-[80%] relative">
//                         <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             strokeWidth="1.5"
//                             stroke="currentColor"
//                             className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"
//                         >
//                             <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
//                             />
//                         </svg>

//                         <input
//                             className="bg-[#262626] text-[#948f8f] h-12.5 w-full py-5 font-medium  rounded-full text-md pl-12"
//                             type="text"
//                             placeholder="Search gadgets, device"
//                         />
//                     </div>

//                 </div>

//                 {/* Desktop Menu */}
//                 <div className="hidden sm:flex items-center text-white text-[16px] gap-8 font-medium font-sans">
//                     <div className="flex items-center gap-1 cursor-pointer">
//                         <h3>Category</h3>
//                         <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="16"
//                             height="16"
//                             fill="currentColor"
//                             className="bi bi-chevron-down"
//                             viewBox="0 0 16 16"
//                         >
//                             <path
//                                 fillRule="evenodd"
//                                 d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
//                             />
//                         </svg>
//                     </div>
//                     <h3 className="cursor-pointer">About</h3>
//                     <h3 className="cursor-pointer">FAQ</h3>
//                 </div>

//                 {/* Mobile Menu Button */}
//                 <button
//                     className="sm:hidden text-white text-2xl"
//                     onClick={() => setOpen(true)}
//                 >
//                     ☰
//                 </button>
//             </div>

//             {/* Sidebar Overlay */}
//             {open && (
//                 <div
//                     onClick={() => setOpen(false)}
//                     className="fixed inset-0 bg-black/50 backdrop-blur-sm sm:hidden"
//                 ></div>
//             )}

//             {/* Mobile Sidebar */}
//             <div
//                 className={`fixed top-0 left-0 h-full w-[70%] bg-black text-white p-6 pt-10 z-50 transform transition-transform duration-300 sm:hidden ${open ? "translate-x-0" : "-translate-x-full"
//                     }`}
//             >
//                 <button
//                     onClick={() => setOpen(false)}
//                     className="text-white text-2xl absolute top-4 right-4"
//                 >
//                     ✕
//                 </button>

//                 <h3 className="mt-6 mb-4 text-xl font-semibold">Category</h3>
//                 <h3 className="mb-4 text-xl">About</h3>
//                 <h3 className="mb-4 text-xl">FAQ</h3>
//             </div>
//         </>
//     );
// }

// export default Header;
import { motion } from 'framer-motion';
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX
} from 'react-icons/fi';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'New Arrivals', href: '/new' },
  { name: 'About', href: '/about' },
  { name: 'Shores', href: '/shop' },
];

const headerVariants = {
  hidden: { y: -100 },
  visible: {
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};

const mobileMenuVariants = {
  closed: {
    x: '100%',
    transition: { duration: 0.4, ease: 'easeInOut' },
  },
  open: {
    x: 0,
    transition: { duration: 0.4, ease: 'easeInOut' },
  },
};

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.header
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-3xl font-bold text-white"
            >
              <Link to="/">
                <img
                  className="h-15 rounded-2xl"
                  src="./src/assets/logo.png"
                  alt="logo"
                />
              </Link>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-10">
              <motion.ul
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                initial="hidden"
                animate="visible"
                className="flex space-x-10"
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link.name}
                    variants={linkVariants}
                    className="relative group"
                  >
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300" />
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center space-x-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="hidden md:flex items-center bg-gray-800/50 rounded-full px-5 py-2.5"
              >
                <FiSearch className="text-gray-400 mr-3" size={20} />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="bg-transparent outline-none text-white w-48 placeholder-gray-500"
                />
              </motion.div>

              <div className="flex items-center space-x-5">
                <Link to={"/login"}>
                  <FiUser size={24} className="text-gray-300" />
                </Link>
                <div className="relative text-gray-300">
                  <FiShoppingCart size={24} />
                  <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    30
                  </span>
                </div>

                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="lg:hidden text-gray-300"
                >
                  {mobileOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                </button>
              </div>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <motion.nav
        variants={mobileMenuVariants}
        initial="closed"
        animate={mobileOpen ? 'open' : 'closed'}
        className="fixed right-0 top-0 h-full w-80 bg-gray-950 z-50 lg:hidden"
      >
        <ul className="p-8 space-y-6">
          {navLinks.map((link) => (
            <motion.li key={link.name} whileHover={{ x: 10 }}>
              <Link
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-gray-300 hover:text-blue-400 text-xl"
              >
                {link.name}
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.nav>
    </>
  );
}
