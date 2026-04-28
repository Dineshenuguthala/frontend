import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Users, Clock, Shield, Sparkles, Zap, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const heroVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, type: 'spring' } }
};

const iconJump = {
  rest: { y: 0 },
  hover: { y: -12, transition: { type: 'spring', stiffness: 300 } }
};

const LandingPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-100 via-fuchsia-100 to-yellow-50 px-4 pt-12 pb-24 flex flex-col justify-between">
    {/* Hero Section */}
    <motion.div
      initial="hidden"
      animate="show"
      variants={heroVariants}
      className="text-center"
    >
      <div className="flex justify-center mb-7">
        <motion.div
          whileHover="hover"
          initial="rest"
          animate="rest"
          variants={iconJump}
          className="relative"
        >
          <MessageCircle className="h-20 w-20 text-blue-600 drop-shadow-lg" />
          <motion.div
            animate={{ rotate: [0, 35, -20, 0], scale: [1, 1.07, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-3 -right-4"
          >
            <Sparkles className="h-8 w-8 text-yellow-400 animate-pulse" />
          </motion.div>
        </motion.div>
      </div>
      <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
        <span className="bg-gradient-to-r from-blue-600 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
          Customer Support
        </span> <br />
        <span className="text-4xl md:text-6xl block mt-2 animate-fade-in-up">Made Simple</span>
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1.0 }}
        className="text-xl text-gray-600 max-w-2xl mx-auto my-3 mb-6"
      >
        Get instant help from Echo Mind or connect with our expert support team.<br />
        Solve your problems 24/7 with lightning-fast responses, secure conversations, and joyful experience!
      </motion.p>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6, type: 'spring' }}
      >
        <Link
          to="/register"
          className="inline-block px-8 py-4 rounded-full bg-gradient-to-tr from-blue-500 via-teal-400 to-pink-400 text-white text-lg font-bold shadow-md hover:scale-105 hover:from-pink-500 hover:via-yellow-400 hover:to-lime-400 transition-all duration-200 animate__animated animate__bounce"
        >
          Get Started 🚀
        </Link>
      </motion.div>
    </motion.div>

    {/* Animated Features Section */}
    <div className="max-w-4xl mx-auto mt-20 grid md:grid-cols-2 gap-10">
      <FeatureCard
        Icon={Users}
        title="Human + AI Agents"
        description="Get a perfect blend of helpful humans and intelligent AI working together."
        delay={0}
      />
      <FeatureCard
        Icon={Clock}
        title="24/7 Availability"
        description="No more waiting! Help is always available, any time, any day."
        delay={0.2}
      />
      <FeatureCard
        Icon={Shield}
        title="End-to-End Security"
        description="Your conversations and data are always securely encrypted."
        delay={0.4}
      />
      <FeatureCard
        Icon={Zap}
        title="Lightning Fast"
        description="Experience responses at the speed of thought—no more delays."
        delay={0.6}
      />
    </div>

    {/* Trust Section */}
    <motion.div
      className="mt-24 flex flex-col items-center"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <Heart className="h-10 w-10 text-pink-500 animate-pulse" />
      <p className="mt-2 text-lg text-purple-700 font-semibold animate-fade-in">
        Trusted by thousands. Loved by everyone 🥳
      </p>
    </motion.div>
  </div>
);

const FeatureCard = ({ Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.92 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="rounded-3xl p-8 bg-white bg-opacity-70 shadow-lg hover:shadow-xl transition-shadow border-2 border-fuchsia-100 hover:border-pink-200"
  >
    <div className="mb-2 flex items-center">
      <Icon className="h-8 w-8 text-blue-500 animate-wiggle drop-shadow-md" />
      <span className="ml-3 text-2xl font-bold text-gray-700">{title}</span>
    </div>
    <p className="text-gray-500 text-lg">{description}</p>
  </motion.div>
);

export default LandingPage;
