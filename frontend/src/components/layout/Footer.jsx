import { Link } from 'react-router-dom';
import { Dumbbell, Share2, MessageCircle, Rss, Globe, Phone, Mail, MapPin } from 'lucide-react';
const Footer = () => (
  <footer className="bg-dark-900 border-t border-dark-600 pt-16 pb-8">
    <div className="page-container">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-lime-gradient flex items-center justify-center shadow-lime">
              <Dumbbell className="w-5 h-5 text-dark-900" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-900 text-xl text-white">GYM<span className="text-lime-400">PRO</span></span>
          </Link>
          <p className="text-sm text-gray-500 leading-relaxed">
            Transform your body and mind with elite training programs and world-class facilities.
          </p>
          <div className="flex gap-2">
            {[
              { icon: Share2, href: '#', label: 'Instagram' },
              { icon: MessageCircle, href: '#', label: 'Twitter' },
              { icon: Rss, href: '#', label: 'YouTube' },
              { icon: Globe, href: '#', label: 'Facebook' },
            ].map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} aria-label={label}
                className="w-9 h-9 rounded-xl bg-dark-700 border border-dark-500 flex items-center justify-center text-gray-500 hover:text-lime-400 hover:border-lime-400/50 transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="section-label mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {[['/', 'Home'], ['/about', 'About'], ['/programs', 'Programs'], ['/membership', 'Membership'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-sm text-gray-500 hover:text-lime-400 transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="section-label mb-4">Programs</h4>
          <ul className="space-y-2">
            {['Muscle Gain', 'Weight Loss', 'Cardio', 'Yoga', 'Personal Training', 'HIIT'].map((p) => (
              <li key={p}>
                <Link to="/programs" className="text-sm text-gray-500 hover:text-lime-400 transition-colors">{p}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="section-label mb-4">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 text-sm text-gray-500">
              <MapPin className="w-4 h-4 text-lime-400 mt-0.5 flex-shrink-0" />
              123 Elite Street, Fitness District, City - 110001
            </li>
            <li className="flex items-center gap-2.5 text-sm text-gray-500">
              <Phone className="w-4 h-4 text-lime-400 flex-shrink-0" />
              <a href="tel:+1234567890" className="hover:text-lime-400 transition-colors">+1 (234) 567-890</a>
            </li>
            <li className="flex items-center gap-2.5 text-sm text-gray-500">
              <Mail className="w-4 h-4 text-lime-400 flex-shrink-0" />
              <a href="mailto:hello@gympro.com" className="hover:text-lime-400 transition-colors">hello@gympro.com</a>
            </li>
          </ul>
          <div className="mt-4 p-3 rounded-xl bg-dark-700 border border-dark-500 text-xs text-gray-500 space-y-0.5">
            <p className="font-semibold text-gray-400">Opening Hours</p>
            <p>Mon – Fri: 5:00 AM – 11:00 PM</p>
            <p>Sat – Sun: 6:00 AM – 9:00 PM</p>
          </div>
        </div>
      </div>
      <div className="divider pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-600">© {new Date().getFullYear()} GymPro. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;
