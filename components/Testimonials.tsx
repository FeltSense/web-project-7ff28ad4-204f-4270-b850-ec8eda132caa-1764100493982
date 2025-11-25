'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "AntiVenom's rapid response team saved my life. Their expertise with snakebite treatment is unmatched. Within minutes of arrival, I received the right antivenom and proper care.",
      name: "Sarah Martinez",
      role: "Hiking Enthusiast",
      avatar: "https://i.pravatar.cc/150?img=47",
      rating: 5
    },
    {
      quote: "As a wilderness guide, I trust AntiVenom for all our emergency protocols. Their 24/7 hotline and expert consultation have been invaluable for our team's safety training.",
      name: "James Chen",
      role: "Wilderness Guide",
      avatar: "https://i.pravatar.cc/150?img=33",
      rating: 5
    },
    {
      quote: "The education program from AntiVenom helped our hospital staff improve snakebite response times by 60%. Their training is comprehensive and potentially life-saving.",
      name: "Dr. Aisha Patel",
      role: "Emergency Medicine Director",
      avatar: "https://i.pravatar.cc/150?img=45",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Lives Saved, Trust Earned
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Real stories from patients, guides, and medical professionals who rely on AntiVenom
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-xl">★</span>
                ))}
              </div>
              
              <p className="text-slate-500 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={56}
                  height={56}
                  className="rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
