'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield, CheckCircle, Award } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-white pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-teal-50 text-teal-600 px-4 py-2 rounded-full"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm font-semibold">FDA Approved & Clinically Tested</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-slate-900"
            >
              Fast-Acting Relief When Every Second Counts
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed"
            >
              Professional-grade antivenom solutions trusted by healthcare providers worldwide. Rapid neutralization, proven efficacy, life-saving results.
            </motion.p>

            {/* Trust Elements */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-teal-600" />
                  <span className="text-2xl font-bold text-slate-900">98%</span>
                </div>
                <p className="text-sm text-slate-500">Success Rate</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-2xl font-bold text-slate-900">50K+</span>
                </div>
                <p className="text-sm text-slate-500">Lives Saved</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-teal-600" />
                  <span className="text-2xl font-bold text-slate-900">24/7</span>
                </div>
                <p className="text-sm text-slate-500">Support</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md group"
              >
                Request Information
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300"
              >
                Learn More
              </a>
            </motion.div>

            {/* Certification Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center space-x-6 pt-4"
            >
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Certified By</p>
                  <p className="text-sm font-semibold text-slate-900">WHO & FDA</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Award Winner</p>
                  <p className="text-sm font-semibold text-slate-900">Medical Innovation</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80"
                alt="Medical professional preparing antivenom treatment"
                width={800}
                height={900}
                className="w-full h-auto"
                priority
              />
              {/* Floating Trust Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white rounded-xl shadow-lg p-6 border border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Response Time</p>
                    <p className="text-3xl font-bold text-slate-900">
                      <span className="text-teal-600">&lt;15</span> min
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-teal-600" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
