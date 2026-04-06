import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const plans = [
  {
    name: "Free",
    price: "$0/mo",
    features: ["Basic features", "Up to 5 projects", "Community support"],
    highlight: false,
    color: "from-gray-500 to-gray-600",
    icon: "🎯"
  },
  {
    name: "Pro",
    price: "$9.99/mo",
    features: ["All Free features", "Advanced analytics", "Priority support", "Unlimited projects"],
    highlight: true,
    color: "from-blue-500 to-purple-600",
    icon: "🚀"
  },
  {
    name: "Enterprise",
    price: "$29.99/mo",
    features: ["All Pro features", "Team management", "Custom solutions", "24/7 dedicated support"],
    highlight: false,
    color: "from-purple-500 to-pink-600",
    icon: "💎"
  },
];

const Pricing = () => {
  const [flippedCard, setFlippedCard] = useState(null);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            x: [0, 50, 0]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-15"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Floating particles */}
        {Array.from({ length: 15 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              delay: Math.random() * 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-gray-800 relative z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Choose the Right Plan for You! 💎
      </motion.h2>

      <motion.div
        ref={ref}
        className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {plans.map((plan, idx) => (
          <motion.div
            key={idx}
            className={`relative preserve-3d cursor-pointer ${
              plan.highlight ? 'scale-105' : ''
            }`}
            variants={itemVariants}
            whileHover={{ scale: plan.highlight ? 1.08 : 1.05 }}
            onHoverStart={() => setFlippedCard(idx)}
            onHoverEnd={() => setFlippedCard(null)}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front of card */}
            <motion.div
              className={`p-8 rounded-3xl shadow-xl text-center transition-all duration-500 hover:shadow-2xl relative overflow-hidden ${
                plan.highlight
                  ? `bg-gradient-to-br ${plan.color} text-white`
                  : 'bg-white text-gray-800 hover:-translate-y-2'
              }`}
              animate={{
                rotateY: flippedCard === idx ? 180 : 0,
                scale: flippedCard === idx ? 0.95 : 1,
              }}
              transition={{ duration: 0.6 }}
              style={{ backfaceVisibility: 'hidden' }}
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0`}
                animate={{ opacity: plan.highlight ? 0 : 0.05 }}
                transition={{ duration: 0.3 }}
              />

              {/* Icon */}
              <motion.div
                className="text-6xl mb-4"
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {plan.icon}
              </motion.div>

              {plan.highlight && (
                <motion.div
                  className="absolute top-0 right-0 bg-yellow-400 text-black px-3 py-1 rounded-bl-lg font-bold text-sm"
                  initial={{ x: 100 }}
                  animate={{ x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  Most Popular
                </motion.div>
              )}

              <motion.h3
                className="text-3xl font-bold mb-4"
                whileHover={{ scale: 1.1 }}
              >
                {plan.name}
              </motion.h3>

              <motion.p
                className="text-5xl font-bold mb-6"
                whileHover={{ scale: 1.05 }}
                animate={{
                  textShadow: plan.highlight ? [
                    "0 0 10px rgba(255,255,255,0.5)",
                    "0 0 20px rgba(255,255,255,0.8)",
                    "0 0 10px rgba(255,255,255,0.5)",
                  ] : []
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {plan.price}
              </motion.p>

              <ul className="mb-8 space-y-2">
                {plan.features.map((f, i) => (
                  <motion.li
                    key={i}
                    className="flex items-center justify-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <motion.span
                      className="mr-2"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      ✅
                    </motion.span>
                    {f}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className={`px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
                  plan.highlight
                    ? "bg-white text-blue-600 hover:bg-gray-100 hover:scale-105"
                    : `bg-gradient-to-r ${plan.color} text-white hover:from-purple-500 hover:to-pink-600 hover:scale-105`
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Choose Plan
              </motion.button>

              {/* Hover effect particles */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white/50 rounded-full"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${20 + i * 10}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.2,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Back of card (hidden by default, shown on hover) */}
            <motion.div
              className={`absolute inset-0 p-8 rounded-3xl shadow-xl text-center bg-gradient-to-br ${plan.color} text-white`}
              initial={{ rotateY: -180 }}
              animate={{
                rotateY: flippedCard === idx ? 0 : -180,
              }}
              transition={{ duration: 0.6 }}
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <motion.h3
                className="text-2xl font-bold mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: flippedCard === idx ? 1 : 0 }}
                transition={{ delay: 0.3 }}
              >
                Why Choose {plan.name}?
              </motion.h3>

              <motion.div
                className="space-y-3 text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: flippedCard === idx ? 1 : 0,
                  y: flippedCard === idx ? 0 : 20
                }}
                transition={{ delay: 0.5 }}
              >
                <p className="flex items-center">
                  <span className="mr-2">⚡</span>
                  {plan.name === 'Free' ? 'Perfect for getting started' :
                   plan.name === 'Pro' ? 'Ideal for growing businesses' :
                   'Ultimate solution for enterprises'}
                </p>
                <p className="flex items-center">
                  <span className="mr-2">🎯</span>
                  30-day money-back guarantee
                </p>
                <p className="flex items-center">
                  <span className="mr-2">🔒</span>
                  Secure & encrypted data
                </p>
                <p className="flex items-center">
                  <span className="mr-2">📞</span>
                  24/7 customer support
                </p>
              </motion.div>

              <motion.button
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-white text-gray-800 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Pricing;