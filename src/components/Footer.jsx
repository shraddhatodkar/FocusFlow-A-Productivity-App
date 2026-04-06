// import React from 'react';
// import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

// const Footer = () => {
//   return (
//     <footer className="bg-gray-800 text-white py-10">
//       <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
//         <p>&copy; 2026 FocusFlow. All rights reserved.</p>
//         <div className="flex space-x-4 mt-4 md:mt-0">
//           <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
//           <FaTwitter className="hover:text-blue-500 cursor-pointer" />
//           <FaInstagram className="hover:text-blue-500 cursor-pointer" />
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const socialIcons = [
    { Icon: FaFacebookF, color: 'hover:bg-blue-600', name: 'Facebook' },
    { Icon: FaTwitter, color: 'hover:bg-sky-500', name: 'Twitter' },
    { Icon: FaInstagram, color: 'hover:bg-pink-500', name: 'Instagram' },
    { Icon: FaLinkedin, color: 'hover:bg-blue-700', name: 'LinkedIn' },
  ];

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Features', id: 'features' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300 py-16 relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        ></motion.div>
        <motion.div
          className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">

        {/* Logo + Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4"
            whileHover={{ scale: 1.05 }}
          >
            FocusFlow
          </motion.h2>
          <p className="text-gray-400 leading-relaxed">
            Stay organized, boost productivity, and achieve your goals with our cutting-edge tools designed for modern professionals.
          </p>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-white mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {quickLinks.map((link, index) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="hover:text-blue-400 cursor-pointer transition-colors duration-300 text-left"
                >
                  {link.name}
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-white mb-6">Follow Us</h3>
          <div className="flex space-x-4">
            {socialIcons.map((social, index) => (
              <motion.div
                key={social.name}
                className={`p-4 bg-gray-700 rounded-full ${social.color} transition-all duration-300 cursor-pointer group`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <social.Icon className="text-white text-lg group-hover:scale-110 transition-transform" />
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Bottom line */}
      <motion.div
        className="text-center text-gray-500 mt-12 border-t border-gray-700 pt-8 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="text-sm">
          © 2026 FocusFlow. All rights reserved. | Made with ❤️ for productivity enthusiasts.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;