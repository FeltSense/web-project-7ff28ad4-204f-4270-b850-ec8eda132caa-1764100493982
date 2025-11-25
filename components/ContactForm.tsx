'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: '7ff28ad4-204f-4270-b850-ec8eda132caa',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Contact Info */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-white mb-6">
              Get Emergency Support Now
            </h2>
            <p className="text-lg text-slate-300 mb-12 leading-relaxed">
              Our AntiVenom specialists are standing by 24/7 to provide immediate assistance. Reach out for emergency treatment information or general inquiries.
            </p>

            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="flex items-start gap-4">
                <div className="bg-teal-50 rounded-xl p-4 flex-shrink-0">
                  <Phone className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Emergency Hotline</h3>
                  <p className="text-slate-300">1-800-ANTIVENOM</p>
                  <p className="text-sm text-slate-400 mt-1">Available 24/7 for urgent cases</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-teal-50 rounded-xl p-4 flex-shrink-0">
                  <Mail className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Email Support</h3>
                  <p className="text-slate-300">support@antivenom.health</p>
                  <p className="text-sm text-slate-400 mt-1">Response within 2 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-teal-50 rounded-xl p-4 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Treatment Centers</h3>
                  <p className="text-slate-300">500+ locations nationwide</p>
                  <p className="text-sm text-slate-400 mt-1">Find the nearest facility</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-teal-50 rounded-xl p-4 flex-shrink-0">
                  <Clock className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Operating Hours</h3>
                  <p className="text-slate-300">24/7/365 Emergency Care</p>
                  <p className="text-sm text-slate-400 mt-1">Always here when you need us</p>
                </div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="mt-12 pt-8 border-t border-slate-700">
              <div className="flex items-center gap-3">
                <div className="bg-amber-400 rounded-full p-2">
                  <svg className="w-5 h-5 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold">Certified Treatment Provider</p>
                  <p className="text-sm text-slate-400">Accredited by National Health Board</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
              Request Information
            </h3>
            <p className="text-slate-500 mb-8">
              Fill out the form and we'll get back to you within minutes.
            </p>

            {status === 'success' ? (
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
                <div className="bg-teal-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-2">Message Received!</h4>
                <p className="text-slate-600">
                  Our team will contact you shortly. For urgent matters, please call our emergency hotline.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 transition-all duration-300"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-xl border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 transition-all duration-300"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full rounded-xl border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 transition-all duration-300"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full rounded-xl border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 transition-all duration-300 resize-none"
                    placeholder="Please describe your situation or inquiry..."
                  />
                </div>

                {status === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                    <p className="text-red-700 font-semibold">
                      Something went wrong. Please try again or call our hotline.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>

                <p className="text-xs text-slate-400 text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
