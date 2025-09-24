import React, { useState, useEffect } from "react";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const menuItems = [
    { name: "Home", id: "home" },
    { name: "About Me", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  // Parent animation container
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration:3,
        delayChildren: 1, // wait 1s before starting
        staggerChildren: 0.2, // gap between each item animation
      },
    },
  };

  // Child elements animation
  const item = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <nav className="w-full bg-white dark:bg-gray-950 shadow-lg sticky top-0 z-50 transition-colors duration-500">
      <motion.div
        className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Logo */}
        <motion.div
          variants={container}
          className="font-logo2 text-3xl font-bold text-emerald-600 dark:text-emerald-400"
        >
          Ayush<span className="animate-pulse">.</span>
        </motion.div>

        {/* Desktop Menu */}
        <motion.div className="hidden md:flex gap-4">
          {menuItems.map((itemObj) => (
            <motion.div key={itemObj.id} variants={item}>
              <Link
                to={itemObj.id}
                smooth={true}
                duration={600}
                offset={-70}
                className="font-poppins px-5 py-2 rounded-full bg-emerald-50 dark:bg-gray-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-700 cursor-pointer font-medium transition-all duration-300 shadow-sm"
              >
                {itemObj.name}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Section */}
        <motion.div className="flex items-center gap-2" variants={container}>
          <motion.button
            variants={item}
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 cursor-pointer rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 shadow-md"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </motion.button>

          {/* Mobile Menu Toggle */}
          <motion.button
            variants={item}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="ml-2 md:hidden p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 shadow-md cursor-pointer"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="md:hidden bg-white dark:bg-gray-950 px-6 py-4 flex flex-col gap-3 shadow-lg transition-all duration-300"
        >
          {menuItems.map((itemObj) => (
            <Link
              key={itemObj.id}
              to={itemObj.id}
              smooth={true}
              duration={600}
              offset={-70}
              className="px-5 py-2 rounded-full bg-emerald-50 dark:bg-gray-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-700 cursor-pointer font-medium transition-all duration-300 shadow-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {itemObj.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
