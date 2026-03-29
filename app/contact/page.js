'use client';

import { useState } from 'react';
import SectionHeading from '../../components/SectionHeading';

const contactMethods = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'lenn.akamine@gmail.com',
    href: 'mailto:lenn.akamine@gmail.com',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    label: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://linkedin.com/in/lenn-a-growth',
  },
];

const services = [
  'Ecommerce Growth',
  'Digital Marketing',
  'AI Automation',
  'Full Stack Growth',
  'Other',
];

const budgets = [
  'Under $1,000/mo',
  '$1,000 - $3,000/mo',
  '$3,000 - $5,000/mo',
  '$5,000 - $10,000/mo',
  '$10,000+/mo',
  'Not sure yet',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to Formspree, Netlify Forms, or your preferred form handler
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nCompany: ${formData.company}\nService: ${formData.service}\nBudget: ${formData.budget}\n\n${formData.message}`
    );
    window.location.href = `mailto:lenn.akamine@gmail.com?subject=LennGrowth Inquiry from ${formData.name}&body=${mailtoBody}`;
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden section-padding pt-28 lg:pt-40 bg-grid">
        <div className="gradient-orb w-[400px] h-[400px] bg-brand-accent/15 -top-32 right-1/3" />
        <div className="relative max-w-4xl mx-auto text-center">
          <SectionHeading
            tag="Contact"
            title={<>Let&apos;s Talk <span className="gradient-text">Growth</span></>}
            description="Ready to scale your business? Fill out the form below and I'll get back to you within 24 hours with a custom plan."
          />
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 -mt-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="glass-card p-8 lg:p-10 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Company / Brand
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 text-sm appearance-none"
                  >
                    <option value="" className="bg-brand-dark">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-brand-dark">{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Monthly Budget
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 text-sm appearance-none"
                  >
                    <option value="" className="bg-brand-dark">Select budget range</option>
                    {budgets.map((b) => (
                      <option key={b} value={b} className="bg-brand-dark">{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Tell Me About Your Project *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What are your goals? What challenges are you facing? What does success look like for you?"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 text-sm resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto text-base px-10 py-4">
                Send Message
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <div className="glass-card p-8">
              <h3 className="text-lg font-semibold mb-6">Get in Touch</h3>
              <div className="space-y-5">
                {contactMethods.map((method, i) => (
                  <a
                    key={i}
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent/20 transition-colors">
                      {method.icon}
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">{method.label}</div>
                      <div className="text-sm font-medium group-hover:text-brand-accent transition-colors">
                        {method.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* What to expect */}
            <div className="glass-card p-8">
              <h3 className="text-lg font-semibold mb-4">What to Expect</h3>
              <div className="space-y-4">
                {[
                  { step: '1', text: 'You fill out this form (2 min)' },
                  { step: '2', text: "I respond within 24 hours" },
                  { step: '3', text: 'We hop on a free 30-min strategy call' },
                  { step: '4', text: 'I send you a custom growth proposal' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brand-accent">{item.step}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick note */}
            <div className="bg-brand-accent/5 border border-brand-accent/20 rounded-2xl p-6">
              <p className="text-sm text-gray-400">
                <strong className="text-brand-accent">Prefer to chat?</strong>{' '}
                DM me on{' '}
                <a
                  href="https://linkedin.com/in/lenn-a-growth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-accent hover:text-brand-accentLight underline"
                >
                  LinkedIn
                </a>{' '}
                and mention you came from the site.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
