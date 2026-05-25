import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skill", link: "#skill" },
    { name: "Project", link: "#project" },
    { name: "Contact", link: "#contact" },
  ];

  // Detect active section while scrolling
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const lightColors = {
    navBg: "bg-gradient-to-br from-orange-200/80 to-white/80",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    textHover: "hover:text-orange-500",
    textActive: "text-orange-600",
    button: "from-orange-500 to-amber-500",
  };

  const darkColors = {
    navBg: "bg-gradient-to-br from-gray-800/90 to-black/90",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    textHover: "hover:text-orange-400",
    textActive: "text-orange-400",
    button: "from-orange-500 to-amber-500",
  };

  const colors = darkMode ? darkColors : lightColors;

  function handleNavClick(itemName) {
    setActiveSection(itemName.toLowerCase());
    setIsMenuOpen(false);
  }

  return (
    <div className="fixed top-0 left-0 z-50 flex justify-center w-full px-4 mt-4">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-6xl flex items-center justify-between
        ${colors.navBg}
        backdrop-blur-xl rounded-full px-6 lg:px-8 py-3
        shadow-lg shadow-black/10 border
        ${darkMode ? "border-gray-700" : "border-orange-100"}`}
      >
        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className={`text-2xl font-bold ${colors.textPrimary}`}
        >
          MyPortfolio
          <span className="text-orange-500">.</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => handleNavClick(item.name)}
              className={`relative font-medium transition-all duration-300
              ${
                activeSection === item.name.toLowerCase()
                  ? colors.textActive
                  : colors.textSecondary
              }
              ${colors.textHover}`}
            >
              {item.name}

              {/* Active Indicator */}
              {activeSection === item.name.toLowerCase() && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 right-0 -bottom-2 h-[3px] rounded-full bg-orange-500"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Dark Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition-colors duration-300
            ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <AnimatePresence mode="wait">
              {darkMode ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-5 h-5 text-orange-400" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-5 h-5 text-gray-700" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Hire Me Button */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`hidden lg:block px-6 py-2 font-semibold rounded-full
            bg-gradient-to-r ${colors.button}
            text-white shadow-md hover:shadow-xl transition-all duration-300`}
          >
            Hire me
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg
            ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X
                    className={`w-5 h-5 ${
                      darkMode ? "text-white" : "text-gray-700"
                    }`}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu
                    className={`w-5 h-5 ${
                      darkMode ? "text-white" : "text-gray-700"
                    }`}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className={`absolute top-[120%] left-0 right-0 md:hidden
              rounded-3xl overflow-hidden backdrop-blur-xl shadow-xl border
              ${
                darkMode
                  ? "bg-gray-900/95 border-gray-700"
                  : "bg-white/95 border-gray-200"
              }`}
            >
              <div className="p-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.link}
                    onClick={() => handleNavClick(item.name)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 5 }}
                    className={`block py-3 px-4 rounded-xl font-medium transition-all duration-300
                    ${
                      activeSection === item.name.toLowerCase()
                        ? darkMode
                          ? "bg-gray-800 text-orange-400"
                          : "bg-orange-50 text-orange-600"
                        : colors.textSecondary
                    }`}
                  >
                    {item.name}
                  </motion.a>
                ))}

                <motion.a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className={`block text-center py-3 px-4 rounded-xl font-semibold
                  bg-gradient-to-r ${colors.button}
                  text-white shadow-md`}
                >
                  Hire me
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
};

export default Navbar;