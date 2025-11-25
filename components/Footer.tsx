'use client';

import { Heart, Shield, Activity, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const quickLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Emergency Care', href: '#services' },
    { name: 'Venom Treatment', href: '#services' },
    { name: 'Antivenom Therapy', href: '#services' },
    { name: 'Prevention Programs', href: '#services' }
  ];

  const contactInfo = [
    { icon: Phone, text: '1-800-ANTIVENOM', href: 'tel:1-800-268-4836' },
    { icon: Mail, text: 'care@antivenom.health', href: 'mailto:care@antivenom.health' },
    { icon: MapPin, text: 'Available Nationwide', href: '#contact' }
  ];

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Section - Takes more space */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
              <div className="bg-teal-600 p-2.5 rounded-xl group-hover:bg-teal-700 transition-colors duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">AntiVenom</span>
            </Link>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-md">
              Leading the fight against venomous encounters with cutting-edge antivenom therapy and emergency care. Your safety is our mission.
            </p>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
                <Activity className="w-4 h-4 text-teal-400" />
                <span className="text-sm text-slate-300">24/7 Emergency</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
                <Heart className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-slate-300">10,000+ Lives Saved</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-teal-400 transition-colors duration-300 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.href}
                    className="text-slate-400 hover:text-teal-400 transition-colors duration-300 inline-block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-lg mb-6">Get In Touch</h3>
            <ul className="space-y-5">
              {contactInfo.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.href}
                    className="flex items-start gap-3 text-slate-400 hover:text-teal-400 transition-colors duration-300 group"
                  >
                    <item.icon className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-sm leading-relaxed">{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Emergency CTA */}
            <div className="mt-8 bg-teal-600 rounded-xl p-5 border border-teal-500">
              <p className="text-white font-semibold mb-2 text-sm">Emergency Hotline</p>
              <a 
                href="tel:911" 
                className="text-2xl font-bold text-white hover:text-amber-400 transition-colors duration-300"
              >
                911
              </a>
              <p className="text-teal-100 text-xs mt-1">Available 24/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} AntiVenom. All rights reserved. Saving lives, one treatment at a time.
            </p>
            <div className="flex items-center gap-6">
              <Link 
                href="#privacy" 
                className="text-slate-500 hover:text-teal-400 text-sm transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link 
                href="#terms" 
                className="text-slate-500 hover:text-teal-400 text-sm transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link 
                href="#hipaa" 
                className="text-slate-500 hover:text-teal-400 text-sm transition-colors duration-300"
              >
                HIPAA Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
