'use client';

import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            Get Early Access to AntiVenom
          </h2>
          <p className="text-lg md:text-xl text-slate-500">
            Be among the first to experience our revolutionary health monitoring system. Limited pre-order spots available.
          </p>
        </div>

        {/* Pricing Card - Centered */}
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-10 hover:shadow-md transition-all duration-300">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-semibold mb-6">
              Pre-Order Special
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">$29</span>
                <span className="text-slate-500 text-lg">one-time</span>
              </div>
              <p className="text-slate-500">Save $20 off regular price</p>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-700">Real-time health monitoring</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-700">AI-powered symptom analysis</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-700">Priority customer support</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-700">Lifetime updates included</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-700">Access to exclusive beta features</span>
              </div>
            </div>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Pre-Order Now - $29
            </button>

            {/* Trust Badge */}
            <p className="text-center text-sm text-slate-500 mt-6">
              Secure checkout powered by Stripe • 30-day money-back guarantee
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-slate-500">
            Questions? <a href="#contact" className="text-teal-600 hover:text-teal-700 font-semibold transition-colors">Contact our team</a>
          </p>
        </div>
      </div>
    </section>
  );
}
