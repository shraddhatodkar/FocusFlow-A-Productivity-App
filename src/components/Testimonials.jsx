import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const testimonials = [
  { name: "Alice Johnson", role: "Designer", feedback: "FocusFlow boosted my productivity like never before! The analytics are incredible.", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150" },
  { name: "Bob Smith", role: "Developer", feedback: "Managing tasks has never been easier. Highly recommend!", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
  { name: "Carol Williams", role: "Project Manager", feedback: "The time tracking feature is a game-changer for our team.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
];

const Testimonials = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-white via-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-16 h-16 bg-blue-200 rounded-full opacity-30"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        ></motion.div>
        <motion.div
          className="absolute bottom-20 right-20 w-12 h-12 bg-purple-200 rounded-full opacity-40"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        ></motion.div>
      </div>

      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-gray-800 relative z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        What Our Users Say? 🌟
      </motion.h2>

      <motion.div
        ref={ref}
        className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            className="p-8 border-2 border-gray-200 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white hover:border-blue-300"
            variants={itemVariants}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center mb-4">
              <motion.img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full mr-4 border-2 border-blue-500"
                whileHover={{ scale: 1.1 }}
              />
              <div>
                <h4 className="font-bold text-lg text-gray-800">{t.name}</h4>
                <p className="text-gray-500">{t.role}</p>
              </div>
            </div>
            <motion.p
              className="text-gray-700 italic leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              "{t.feedback}"
            </motion.p>
            <div className="mt-4 flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  className="text-2xl"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  ⭐
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;