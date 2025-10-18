"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Building2 } from "lucide-react";

const NavigationMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const menuItems = [
    { id: "servicos", label: "Serviços" },
    { id: "atuacao", label: "Áreas de Atuação" },
    { id: "contato", label: "Contato" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection("servicos")}
          >
            <Building2 className="h-8 w-8 text-blue-800" />
            <span className="text-xl font-bold text-blue-900">M2</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <motion.button
                key={item.id}
                className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-300"
                onClick={() => scrollToSection(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
            <motion.button
              className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-2 rounded-full font-medium transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
            >
              Fale Conosco
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden py-4 border-t border-gray-200"
            >
              <div className="flex flex-col space-y-3">
                {menuItems.map((item) => (
                  <motion.button
                    key={item.id}
                    className="text-left text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-50 transition-all duration-300"
                    onClick={() => scrollToSection(item.id)}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <motion.button
                  className="text-left bg-blue-800 hover:bg-blue-900 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 mt-2"
                  whileHover={{ scale: 1.02, x: 5 }}
                  onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
                >
                  Fale Conosco
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default NavigationMenu;