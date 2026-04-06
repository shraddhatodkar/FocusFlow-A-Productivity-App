import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaClock, FaTasks, FaChartLine } from 'react-icons/fa';

const features = [
  { icon: <FaClock />, title: "Time Tracking", desc: "Track your tasks and stay on schedule with precision.", stat: "10K+", statLabel: "Hours Saved" },
  { icon: <FaTasks />, title: "Task Management", desc: "Organize your workflow easily with intuitive tools.", stat: "500K+", statLabel: "Tasks Completed" },
  { icon: <FaChartLine />, title: "Analytics", desc: "Visualize your productivity growth with detailed insights.", stat: "95%", statLabel: "Efficiency Boost" },
];

const AnimatedCounter = ({ value, duration = 2000 }) => {
  const [count, setCount] = React.useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });

  React.useEffect(() => {
    if (inView) {
      let start = 0;
      const end = parseInt(value.replace(/[^\d]/g, ''));
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {value.includes('%') ? `${count}%` : `${count.toLocaleString()}${value.replace(/\d/g, '')}`}
    </span>
  );
};

const Features = () => {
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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background pattern with animation */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-200 to-purple-200 transform rotate-12 scale-150"
          animate={{ rotate: [12, 15, 12], scale: [1.5, 1.6, 1.5] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
      </div>

      {/* Floating particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-blue-400/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            delay: Math.random() * 2,
            repeat: Infinity,
          }}
        />
      ))}

      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-gray-800 relative z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Powerful Features to Boost Your Productivity! 🚀
      </motion.h2>

      <motion.div
        ref={ref}
        className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 text-center group cursor-pointer relative overflow-hidden"
            variants={itemVariants}
            whileHover={{
              scale: 1.05,
              rotateY: 5,
              boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated background gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />

            <motion.div
              className="text-blue-500 text-5xl mb-6 flex justify-center group-hover:text-purple-500 transition-colors duration-300 relative z-10"
              whileHover={{
                rotate: [0, -10, 10, -10, 0],
                scale: [1, 1.1, 1.1, 1.1, 1]
              }}
              transition={{ duration: 0.6 }}
            >
              {f.icon}
            </motion.div>

            <motion.h3
              className="text-2xl font-semibold mb-3 text-gray-800 relative z-10"
              whileHover={{ scale: 1.05 }}
            >
              {f.title}
            </motion.h3>

            <motion.p
              className="text-gray-600 leading-relaxed mb-6 relative z-10"
              whileHover={{ scale: 1.02 }}
            >
              {f.desc}
            </motion.p>

            {/* Animated Statistics */}
            <motion.div
              className="border-t border-gray-200 pt-4 relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.2 }}
            >
              <motion.div
                className="text-3xl font-bold text-blue-600 mb-1"
                whileHover={{ scale: 1.1 }}
              >
                <AnimatedCounter value={f.stat} />
              </motion.div>
              <div className="text-sm text-gray-500">{f.statLabel}</div>
            </motion.div>

            {/* Hover effect rings */}
            <motion.div
              className="absolute inset-0 rounded-3xl border-2 border-blue-200 opacity-0 group-hover:opacity-50"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Wave animation at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-16 overflow-hidden">
        <motion.svg
          className="absolute bottom-0 overflow-hidden"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          version="1.1"
          viewBox="0 0 2560 100"
          x="0"
          y="0"
        >
          <motion.polygon
            className="fill-white"
            points="2560 0 2560 100 0 100"
            animate={{
              points: [
                "2560 0 2560 100 0 100",
                "2560 0 2560 100 0 80",
                "2560 0 2560 100 0 100"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>
      </div>
    </section>
  );
};

export default Features;