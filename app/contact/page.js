'use client';

import { useState } from 'react';

const services = [
  'Ecommerce Growth',
  'Digital Marketing',
  'AI Automation',
  'A bit of everything',
  'Not sure yet',
];

const budgets = [
  'Under $1,000/mo',
  '$1,000 - $3,000/mo',
  '$3,000 - $5,000/mo',
  '$5,000+/mo',
  'Let\'s figure it out together',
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

  const inputClasses = "w-full px-4 py-3 rounded-btn bg-white border border-brand-stoneLight/30 text-brand-charcoal placeholder-brand-stone/50 focus:outline-none focus:border-brand-warm/50 focus:ring-1 focus:ring-brand-warm/50 text-sm font-sans";
  const labelClasses = "block text-xs font-sans font-medium text-brand-charcoal mb-2";

  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-28 lg:pt-40">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag mb-4 block">Contact</span>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.12] mb-6 text-brand-charcoal">
            Let&apos;s have a <span className="accent-text">conversation.</span>
          </h1>
          <p className="text-brand-stone leading-relaxed max-w-xl mx-auto">
            Tell me a bit about your business and what you&apos;re looking for. I&apos;ll get back to you within a day — usually sooner.
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card p-8 lg:p-10 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>Your Name *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Jane Smith" className={inputClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Email *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="jane@company.com" className={inputClasses} />
                </div>
              </div>

              <div>
                <label className={labelClasses}>Company / Brand</label>
                <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Your company name" className={inputClasses} />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>What can I help with?</label>
                  <select name="service" value={formData.service} onChange={handleChange} className={`${inputClasses} appearance-none`}>
                    <option value="">Pick one</option>
                    {services.map((s) => (<option key={s} value={s}>{s}</option>))}
                  </select>
                </div>
                <div>
                  <label className={labelClasses}>Budget (rough is fine)</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} className={`${inputClasses} appearance-none`}>
                    <option value="">Pick a range</option>
                    {budgets.map((b) => (<option key={b} value={b}>{b}</option>))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClasses}>Tell me about your business *</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What do you sell? What's working? What's frustrating? No wrong answers here."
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
            <div className="card p-8">
              <h3 className="font-display text-h2 mb-4 text-brand-charcoal">Other Ways to Reach Me</h3>
              <div className="space-y-4">
                <a href="mailto:lenn@lenngrowth.com" className="flex items-center gap-3 text-sm text-brand-stone hover:text-brand-charcoal transition-colors">
                  <svg className="w-5 h-5 text-brand-warm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  lenn@lenngrowth.com
                </a>
                <a href="https://linkedin.com/in/lenn-a-growth" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-brand-stone hover:text-brand-charcoal transition-colors">
                  <svg className="w-5 h-5 text-brand-warm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="card p-8">
              <h3 className="font-display text-h2 mb-4 text-brand-charcoal">What Happens Next</h3>
              <div className="space-y-3 text-sm text-brand-stone">
                <p>1. You send this form (2 minutes)</p>
                <p>2. I reply within 24 hours</p>
                <p>3. We hop on a quick call if it makes sense</p>
                <p>4. I put together a proposal — no obligation</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
