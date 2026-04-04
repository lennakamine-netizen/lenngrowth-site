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
    value: 'lenn@lenngrowth.com',
    href: 'mailto:lenn@lenngrowth.com',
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
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nCompany: ${formData.company}\nService: ${formData.service}\nBudget: ${formData.budget}\n\n${formData.message}`
    );
    window.location.href = `mailto:lenn@lenngrowth.com?subject=LennGrowth Inquiry from ${formData.name}&body=${mailtoBody}`;
  };

  const inputClasses = "w-full px-4 py-3 rounded-btn bg-brand-creamDark border border-brand-stone/20 text-brand-charcoal placeholder-brand-stone/50 focus:outline-none focus:border-brand-amber/50 focus:ring-1 focus:ring-brand-amber/50 text-sm font-sans";
  const selectClasses = "w-full px-4 py-3 rounded-btn bg-brand-creamDark border border-brand-stone/20 text-brand-charcoal focus:outline-none focus:border-brand-amber/50 focus:ring-1 focus:ring-brand-amber/50 text-sm font-sans appearance-none";
  const labelClasses = "block font-mono text-[10px] uppercase tracking-caps text-brand-charcoal mb-2";

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-charcoal text-brand-cream section-padding pt-28 lg:pt-40">
        <div className="max-w-4xl mx-auto text-center">
          <span className="section-tag mb-6 block">Contact</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] mb-6 text-brand-cream">
            Let&apos;s talk <span className="accent-text">growth.</span>
          </h1>
          <p className="text-base text-brand-cream/60 leading-relaxed max-w-2xl mx-auto">
            Ready to scale your business? Fill out the form below and I&apos;ll get back to you within 24 hours with a custom plan.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card p-8 lg:p-10 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className={labelClasses}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label className={labelClasses}>
                  Company / Brand
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className={inputClasses}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={selectClasses}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClasses}>
                    Monthly Budget
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={selectClasses}
                  >
                    <option value="">Select budget range</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClasses}>
                  Tell Me About Your Project *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What are your goals? What challenges are you facing? What does success look like for you?"
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto">
                Send Message
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <div className="card p-8">
              <h3 className="font-display text-h2 mb-6 text-brand-charcoal">Get in Touch</h3>
              <div className="space-y-5">
                {contactMethods.map((method, i) => (
                  <a
                    key={i}
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-card bg-brand-amber/10 flex items-center justify-center text-brand-amber group-hover:bg-brand-amber/20 transition-colors">
                      {method.icon}
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-caps text-brand-stone">{method.label}</div>
                      <div className="text-sm font-sans font-medium text-brand-charcoal group-hover:text-brand-amber transition-colors">
                        {method.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* What to expect */}
            <div className="card p-8">
              <h3 className="font-display text-h2 mb-4 text-brand-charcoal">What to Expect</h3>
              <div className="space-y-4">
                {[
                  { step: '1', text: 'You fill out this form (2 min)' },
                  { step: '2', text: "I respond within 24 hours" },
                  { step: '3', text: 'We hop on a free 30-min strategy call' },
                  { step: '4', text: 'I send you a custom growth proposal' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-amber/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="font-mono text-[10px] font-medium text-brand-amber">{item.step}</span>
                    </div>
                    <p className="text-sm text-brand-stone">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick note */}
            <div className="bg-brand-amber/5 border border-brand-amber/20 rounded-card p-6">
              <p className="text-sm text-brand-stone">
                <strong className="text-brand-amber">Prefer to chat?</strong>{' '}
                DM me on{' '}
                <a
                  href="https://linkedin.com/in/lenn-a-growth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-amber hover:text-brand-amberLight underline"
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
