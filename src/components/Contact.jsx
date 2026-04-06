import React, { useState } from "react";
import { motion } from "framer-motion";
import { AiOutlineUser, AiOutlineMail, AiOutlineMessage, AiOutlineSend } from "react-icons/ai";

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-blue-300 to-purple-400 rounded-full opacity-20"
          animate={{ scale: [1, 1.5, 1], x: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        ></motion.div>
        <motion.div
          className="absolute bottom-10 right-10 w-16 h-16 bg-gradient-to-r from-pink-300 to-orange-400 rounded-full opacity-25"
          animate={{ scale: [1, 1.3, 1], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        ></motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.h2
          className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get in Touch!
        </motion.h2>
        <motion.p
          className="text-xl text-gray-700 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Have questions or want to collaborate? Send us a message and we'll get back to you soon!
        </motion.p>

        <motion.div
          className="bg-white p-12 rounded-3xl shadow-2xl hover:shadow-3xl transition-shadow duration-500"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {isSubmitted ? (
            <motion.div
              className="text-center py-12"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                className="text-6xl text-green-500 mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 1 }}
              >
                ✅
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
              <p className="text-gray-600">Thank you for reaching out. We'll respond soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              {/* Name Input */}
              <motion.div
                className="relative"
                whileFocus={{ scale: 1.02 }}
              >
                <AiOutlineUser className="absolute top-4 left-4 text-gray-400 text-xl" />
                <motion.input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="pl-12 p-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 w-full text-lg"
                  whileFocus={{ borderColor: "#3B82F6" }}
                  required
                />
              </motion.div>

              {/* Email Input */}
              <motion.div
                className="relative"
                whileFocus={{ scale: 1.02 }}
              >
                <AiOutlineMail className="absolute top-4 left-4 text-gray-400 text-xl" />
                <motion.input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-12 p-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 w-full text-lg"
                  whileFocus={{ borderColor: "#3B82F6" }}
                  required
                />
              </motion.div>

              {/* Message Textarea */}
              <motion.div
                className="relative"
                whileFocus={{ scale: 1.02 }}
              >
                <AiOutlineMessage className="absolute top-4 left-4 text-gray-400 text-xl" />
                <motion.textarea
                  name="message"
                  placeholder="Your Message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  className="pl-12 p-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 w-full text-lg resize-none"
                  whileFocus={{ borderColor: "#3B82F6" }}
                  required
                ></motion.textarea>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                whileTap={{ scale: 0.95 }}
              >
                <AiOutlineSend className="group-hover:translate-x-1 transition-transform" />
                Send Message
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;