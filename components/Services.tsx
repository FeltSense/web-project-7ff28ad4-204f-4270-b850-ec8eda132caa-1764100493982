'use client'

import { motion } from 'framer-motion'
import { Shield, Droplet, Activity, Heart } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Shield,
      title: 'Venom Identification',
      description: 'Rapid identification of venomous bites and stings using AI-powered image recognition and symptom analysis.',
    },
    {
      icon: Droplet,
      title: 'Antivenom Database',
      description: 'Comprehensive database of antivenoms worldwide with availability tracking and emergency protocols.',
    },
    {
      icon: Activity,
      title: 'Emergency Response',
      description: '24/7 telemedicine support with toxicology specialists for immediate guidance during emergencies.',
    },
    {
      icon: Heart,
      title: 'Prevention Training',
      description: 'Educational resources and training programs to prevent venomous encounters and recognize early warning signs.',
    },

  
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Life-Saving Technology
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Advanced tools and expert support to handle venomous emergencies with confidence
          </p>
        </motion.div>

        <div className="relative">
          {/* Central Hub */}
          <div className="flex justify-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-32 h-32 rounded-full bg-teal-600 flex items-center justify-center shadow-lg"
            >
              <Shield className="w-16 h-16 text-white" />
            </motion.div>
          </div>

          {/* Radiating Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-8 h-8 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center mt-16"
          >
            <a
              href="#contact"
              className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Get Started Today
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
