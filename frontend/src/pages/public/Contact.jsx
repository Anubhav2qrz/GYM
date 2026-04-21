import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Share2, MessageCircle, Rss, Send, CheckCircle } from 'lucide-react';
import { contactAPI } from '../../services/api';
import toast from 'react-hot-toast';
const Contact = () => {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const onSubmit = async (data) => {
    try {
      await contactAPI.submit(data);
      setSent(true);
      reset();
      toast.success('Message sent! We\'ll get back to you within 24 hours.');
    } catch {
      toast.error('Failed to send message. Please try again.');
    }
  };
  return (
    <div className="bg-dark-900 pt-20">
      <section className="py-24 bg-grid">
        <div className="page-container text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section-label block mb-3">Get In Touch</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="section-title text-white mb-4">CONTACT <span className="text-lime-400">US</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto">Have questions? We're here to help. Reach out and our team will respond within 24 hours.</motion.p>
        </div>
      </section>
      <section className="py-16">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <h2 className="font-heading font-700 text-2xl text-white mb-6">Send Us a Message</h2>
              {sent ? (
                <div className="card text-center py-12">
                  <CheckCircle className="w-16 h-16 text-lime-400 mx-auto mb-4" />
                  <h3 className="font-heading font-700 text-xl text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-500 mb-6">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="btn-outline">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="input-label">Full Name *</label>
                      <input {...register('name', { required: 'Name is required' })}
                        placeholder="John Doe" className={`input ${errors.name ? 'input-error' : ''}`} />
                      {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="input-label">Email Address *</label>
                      <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                        type="email" placeholder="john@example.com" className={`input ${errors.email ? 'input-error' : ''}`} />
                      {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="input-label">Phone Number</label>
                    <input {...register('phone')} type="tel" placeholder="+1 (234) 567-890" className="input" />
                  </div>
                  <div>
                    <label className="input-label">Subject</label>
                    <input {...register('subject')} placeholder="Membership inquiry, Personal training, etc." className="input" />
                  </div>
                  <div>
                    <label className="input-label">Message *</label>
                    <textarea {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'At least 10 characters' } })}
                      rows={5} placeholder="Tell us how we can help..."
                      className={`input resize-none ${errors.message ? 'input-error' : ''}`} />
                    {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
                  </div>
                  <button type="submit" disabled={isSubmitting} className="btn-primary w-full gap-2">
                    {isSubmitting ? (
                      <><span className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />Sending...</>
                    ) : (
                      <><Send className="w-4 h-4" />Send Message</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-6">
              <div className="card">
                <h3 className="font-heading font-700 text-lg text-white mb-4">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, label: 'Address', value: '123 Elite Street, Fitness District, City - 110001' },
                    { icon: Phone, label: 'Phone', value: '+1 (234) 567-890', href: 'tel:+1234567890' },
                    { icon: Mail, label: 'Email', value: 'hello@gympro.com', href: 'mailto:hello@gympro.com' },
                    { icon: Clock, label: 'Hours', value: 'Mon–Fri: 5AM–11PM · Sat–Sun: 6AM–9PM' },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex gap-3">
                      <div className="w-9 h-9 rounded-xl bg-lime-400/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-lime-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold">{label}</p>
                        {href ? (
                          <a href={href} className="text-sm text-gray-300 hover:text-lime-400 transition-colors">{value}</a>
                        ) : (
                          <p className="text-sm text-gray-300">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <h3 className="font-heading font-700 text-lg text-white mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Share2, label: 'Instagram', href: '#' },
                    { icon: MessageCircle, label: 'Twitter', href: '#' },
                    { icon: Rss, label: 'YouTube', href: '#' },
                  ].map(({ icon: Icon, label, href }) => (
                    <a key={label} href={href} aria-label={label}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-700 border border-dark-500 text-gray-400 hover:text-lime-400 hover:border-lime-400/50 transition-all text-sm">
                      <Icon className="w-4 h-4" /> {label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-dark-500 h-48">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5!2d77.209!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="GymPro Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Contact;
