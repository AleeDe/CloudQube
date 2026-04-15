'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GradientText } from '@/components/ui/GradientText';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { ArrowRight, Zap } from 'lucide-react';

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="home">
      <AnimatedBackground animate className="absolute inset-0" />

      {/* SVG Grid Animation */}
      <svg
        className="absolute top-0 left-0 w-full h-full opacity-30"
        viewBox="0 0 1200 800"
        style={{ pointerEvents: 'none' }}
      >
        <defs>
          <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.05" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grid lines */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.line
            key={`v-${i}`}
            x1={i * 100}
            y1="0"
            x2={i * 100}
            y2="800"
            stroke="url(#gridGradient)"
            strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.3, 0],
              strokeDashoffset: [800, 0],
            }}
            transition={{
              duration: 8,
              delay: i * 0.2,
              repeat: Infinity,
            }}
          />
        ))}

        {/* Morphing circles */}
        <motion.circle
          cx="200"
          cy="150"
          r="50"
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
          opacity="0.4"
          animate={{
            cx: [200, 250, 200],
            cy: [150, 200, 150],
            r: [50, 70, 50],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <motion.circle
          cx="900"
          cy="600"
          r="60"
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
          opacity="0.3"
          animate={{
            cx: [900, 850, 900],
            cy: [600, 650, 600],
            r: [60, 80, 60],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </svg>

      {/* Floating tech particles */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary-500"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <Badge variant="primary" animated>
              <Zap className="w-4 h-4" />
              Next Generation Consulting
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              From Problem{' '}
              <span className="relative inline-block">
                <GradientText>to Solution</GradientText>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-transparent"
                  animate={{ scaleX: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
              {' '}in{' '}
              <span className="text-primary-400">Minutes</span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-dark-300 max-w-3xl mx-auto"
          >
            Next-generation Salesforce consulting powered by advanced AI. Launch your
            portal in minutes, not months. No contracts. No surprises.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="group"
                icon={<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                iconPosition="right"
                onClick={() => {
                  const element = document.getElementById('how-it-works');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Launch Your Portal
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById('how-it-works');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                See How It Works
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-8 mt-12 border-t border-white/10"
          >
            {[
              { label: 'Companies', value: '500+' },
              { label: 'Time Saved', value: '1000+hrs' },
              { label: 'Success Rate', value: '99.8%' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center"
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className="text-2xl sm:text-3xl font-bold text-primary-400"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.2 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-sm text-dark-400 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Neon accents at edges */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl"
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </section>
  );
}
