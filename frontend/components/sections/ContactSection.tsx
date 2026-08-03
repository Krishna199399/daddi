'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { staggerContainerVariants, fadeUpVariants, VIEWPORT_ONCE } from '@/lib/animations';
import type { Contact } from '@/lib/api';

interface FormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactSectionProps {
  contact?: Contact;
}

export function ContactSection({ contact }: ContactSectionProps) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    // Simulate send (replace with EmailJS integration)
    await new Promise((r) => setTimeout(r, 1500));
    setSent(true);
    setLoading(false);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.875rem 1.25rem',
    background: 'rgba(253,248,240,0.05)',
    border: '1px solid rgba(201,148,58,0.2)',
    borderRadius: '0.5rem',
    color: 'var(--cream)',
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  };

  return (
    <section id="contact" className="section-py" style={{ background: 'var(--maroon-deep)' }}>
      <div className="container">
        <SectionTitle
          label="Get in Touch"
          title="Visit "
          goldWord="Us"
          subtitle="We'd love to help you find the perfect piece. Visit us or reach out anytime."
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainerVariants}
          >
            <motion.h3
              variants={fadeUpVariants}
              className="font-serif text-2xl mb-8"
              style={{ color: 'var(--gold)' }}
            >
              Our Store
            </motion.h3>

            {[
              {
                icon: MapPin,
                label: 'Address',
                value: contact?.address || 'Main Market Road, Parbhani, Maharashtra - 431401',
              },
              {
                icon: Phone,
                label: 'Phone',
                value: contact?.phones?.[0] || '+91 99999 99999',
                href: `tel:${contact?.phones?.[0] || '+919999999999'}`,
              },
              {
                icon: Mail,
                label: 'Email',
                value: contact?.emails?.[0] || 'info@daddijewellers.com',
                href: `mailto:${contact?.emails?.[0] || 'info@daddijewellers.com'}`,
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <motion.div
                key={label}
                variants={fadeUpVariants}
                className="flex items-start gap-4 mb-8"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(201,148,58,0.1)', border: '1px solid rgba(201,148,58,0.3)' }}
                >
                  <Icon size={20} style={{ color: 'var(--gold)' }} />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--gold)' }}>{label}</p>
                  {href ? (
                    <a href={href} className="text-sm" style={{ color: 'rgba(253,248,240,0.8)', textDecoration: 'none' }}>
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm" style={{ color: 'rgba(253,248,240,0.8)' }}>{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Store hours */}
            <motion.div
              variants={fadeUpVariants}
              className="p-6 rounded-xl"
              style={{ background: 'rgba(201,148,58,0.05)', border: '1px solid rgba(201,148,58,0.15)' }}
            >
              <h4 className="font-serif text-lg mb-4" style={{ color: 'var(--gold)' }}>Store Hours</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: 'rgba(253,248,240,0.6)' }}>Monday – Saturday</span>
                  <span className="text-sm" style={{ color: 'var(--cream)' }}>10:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: 'rgba(253,248,240,0.6)' }}>Sunday</span>
                  <span className="text-sm" style={{ color: 'var(--cream)' }}>11:00 AM – 7:00 PM</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div
              className="p-8 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,148,58,0.15)' }}
            >
              <h3 className="font-serif text-2xl mb-6" style={{ color: 'var(--gold)' }}>Send an Enquiry</h3>

              {sent ? (
                <motion.div
                  className="flex flex-col items-center text-center py-12"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <CheckCircle size={60} style={{ color: 'var(--gold)' }} />
                  <h4 className="font-serif text-xl mt-4" style={{ color: 'var(--cream)' }}>Thank You!</h4>
                  <p className="text-sm mt-2" style={{ color: 'rgba(253,248,240,0.6)' }}>
                    We've received your message and will get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        {...register('name', { required: true })}
                        placeholder="Your Name"
                        style={{ ...inputStyle, borderColor: errors.name ? 'rgba(255,100,100,0.5)' : 'rgba(201,148,58,0.2)' }}
                        onFocus={(e) => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,148,58,0.1)'; }}
                        onBlur={(e) => { e.target.style.borderColor = errors.name ? 'rgba(255,100,100,0.5)' : 'rgba(201,148,58,0.2)'; e.target.style.boxShadow = 'none'; }}
                      />
                    </div>
                    <div>
                      <input
                        {...register('phone', { required: true })}
                        placeholder="Phone Number"
                        style={{ ...inputStyle, borderColor: errors.phone ? 'rgba(255,100,100,0.5)' : 'rgba(201,148,58,0.2)' }}
                        onFocus={(e) => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,148,58,0.1)'; }}
                        onBlur={(e) => { e.target.style.borderColor = errors.phone ? 'rgba(255,100,100,0.5)' : 'rgba(201,148,58,0.2)'; e.target.style.boxShadow = 'none'; }}
                      />
                    </div>
                  </div>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="Email (optional)"
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,148,58,0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(201,148,58,0.2)'; e.target.style.boxShadow = 'none'; }}
                  />
                  <input
                    {...register('subject')}
                    placeholder="Subject (e.g. Bridal Set Enquiry)"
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,148,58,0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(201,148,58,0.2)'; e.target.style.boxShadow = 'none'; }}
                  />
                  <textarea
                    {...register('message', { required: true })}
                    placeholder="Your message..."
                    rows={4}
                    style={{ ...inputStyle, resize: 'none', borderColor: errors.message ? 'rgba(255,100,100,0.5)' : 'rgba(201,148,58,0.2)' }}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,148,58,0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = errors.message ? 'rgba(255,100,100,0.5)' : 'rgba(201,148,58,0.2)'; e.target.style.boxShadow = 'none'; }}
                  />
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span
                          className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
                          style={{ borderColor: 'var(--maroon-deep)', borderTopColor: 'transparent' }}
                        />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send size={16} />
                        Send Enquiry
                      </span>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
