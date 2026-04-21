import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Zap, Trophy, Users, Clock, Star, ChevronRight, Send, Dumbbell, Flame, Heart, Target } from 'lucide-react';
import { trainersAPI, plansAPI } from '../../services/api';
const Counter = ({ end, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1500, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 4)) * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};
const BMICalc = () => {
  const [form, setForm] = useState({ height: '', weight: '', unit: 'metric' });
  const [result, setResult] = useState(null);
  const calculate = (e) => {
    e.preventDefault();
    let { height, weight, unit } = form;
    height = parseFloat(height); weight = parseFloat(weight);
    if (!height || !weight) return;
    let bmi;
    if (unit === 'metric') {
      bmi = weight / Math.pow(height / 100, 2);
    } else {
      bmi = (703 * weight) / Math.pow(height, 2);
    }
    bmi = parseFloat(bmi.toFixed(1));
    let category, color;
    if (bmi < 18.5) { category = 'Underweight'; color = 'text-blue-400'; }
    else if (bmi < 25) { category = 'Normal Weight'; color = 'text-lime-400'; }
    else if (bmi < 30) { category = 'Overweight'; color = 'text-yellow-400'; }
    else { category = 'Obese'; color = 'text-red-400'; }
    setResult({ bmi, category, color });
  };
  return (
    <div className="card max-w-lg mx-auto p-8">
      <h3 className="font-heading font-700 text-2xl text-white mb-1">BMI Calculator</h3>
      <p className="text-sm text-gray-500 mb-6">Calculate your Body Mass Index instantly</p>
      <div className="flex gap-2 mb-5">
        {['metric', 'imperial'].map(u => (
          <button key={u} onClick={() => setForm(f => ({ ...f, unit: u, height: '', weight: '' }))}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
              form.unit === u ? 'bg-lime-400 text-dark-900' : 'bg-dark-700 text-gray-400 hover:bg-dark-600'
            }`}>{u === 'metric' ? 'Metric (cm/kg)' : 'Imperial (in/lbs)'}</button>
        ))}
      </div>
      <form onSubmit={calculate} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="input-label">{form.unit === 'metric' ? 'Height (cm)' : 'Height (inches)'}</label>
            <input type="number" placeholder={form.unit === 'metric' ? '175' : '70'} value={form.height}
              onChange={e => setForm(f => ({ ...f, height: e.target.value }))}
              className="input" required min="1" />
          </div>
          <div>
            <label className="input-label">{form.unit === 'metric' ? 'Weight (kg)' : 'Weight (lbs)'}</label>
            <input type="number" placeholder={form.unit === 'metric' ? '75' : '165'} value={form.weight}
              onChange={e => setForm(f => ({ ...f, weight: e.target.value }))}
              className="input" required min="1" />
          </div>
        </div>
        <button type="submit" className="btn-primary w-full">Calculate BMI</button>
      </form>
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="mt-5 p-4 rounded-xl bg-dark-700 border border-dark-500 text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Your BMI</p>
          <p className={`font-heading font-900 text-5xl mb-1 ${result.color}`}>{result.bmi}</p>
          <p className={`font-semibold text-sm ${result.color}`}>{result.category}</p>
          <div className="mt-3 h-2 rounded-full bg-dark-600 overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((result.bmi / 40) * 100, 100)}%` }}
              transition={{ duration: 0.8 }} className="h-full rounded-full bg-lime-gradient" />
          </div>
          <p className="text-xs text-gray-600 mt-2">Range: Underweight &lt;18.5 | Normal 18.5–24.9 | Overweight 25–29.9 | Obese ≥30</p>
        </motion.div>
      )}
    </div>
  );
};
const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const { contactAPI: api } = { contactAPI: { subscribe: async ({ email }) => { await new Promise(r => setTimeout(r, 800)); return { data: { success: true } }; } } };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      const { default: toast } = await import('react-hot-toast');
      const { contactAPI } = await import('../../services/api');
      await contactAPI.subscribe({ email });
      setStatus('done'); setEmail('');
      toast.success('Subscribed! Welcome to GymPro community.');
    } catch {
      setStatus('error');
    }
  };
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
      <input type="email" required placeholder="Enter your email"
        value={email} onChange={e => setEmail(e.target.value)}
        className="input flex-1"
        disabled={status === 'loading' || status === 'done'}
      />
      <button type="submit" disabled={status === 'loading' || status === 'done'}
        className="btn-primary px-5 gap-2 flex-shrink-0">
        <Send className="w-4 h-4" />
        {status === 'loading' ? 'Sending...' : status === 'done' ? '✓ Done' : 'Subscribe'}
      </button>
    </form>
  );
};
const Home = () => {
  const navigate = useNavigate();
  const [trainers, setTrainers] = useState([]);
  const [plans, setPlans] = useState([]);
  useEffect(() => {
    trainersAPI.getAll({ active: 'true', limit: 4 }).then(r => setTrainers(r.data.trainers || [])).catch(() => {});
    plansAPI.getAll({ active: 'true' }).then(r => setPlans(r.data.plans || [])).catch(() => {});
  }, []);
  const programs = [
    { icon: Dumbbell, name: 'Muscle Gain', desc: 'Build lean muscle with progressive overload programs.', color: 'lime' },
    { icon: Flame, name: 'Weight Loss', desc: 'Burn fat with high-intensity cardio and strength circuits.', color: 'coral' },
    { icon: Heart, name: 'Cardio Fit', desc: 'Boost endurance with running, cycling, and HIIT routines.', color: 'blue' },
    { icon: Target, name: 'Personal Training', desc: 'One-on-one sessions tailored to your unique goals.', color: 'purple' },
  ];
  return (
    <div className="bg-dark-900">
      <section className="relative min-h-screen flex items-center overflow-hidden bg-grid">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-lime-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-coral-500/5 rounded-full blur-3xl" />
        </div>
        <div className="page-container relative z-10 py-32 pt-48">
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="section-label flex items-center gap-2 mb-6">
                <Zap className="w-3.5 h-3.5" /> Elite Fitness Platform
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="section-title text-white mb-6 leading-none">
              TRANSFORM<br />
              YOUR <span className="text-gradient text-glow">BODY</span><br />
              ELEVATE YOUR<br />
              <span className="text-lime-400">LIMITS</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
              Join thousands of athletes who train smarter, push harder, and achieve the extraordinary with GymPro's elite fitness ecosystem.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4">
              <button onClick={() => navigate('/register')} className="btn-primary text-base px-8 py-4 gap-2">
                Start Your Journey <ArrowRight className="w-5 h-5" />
              </button>
              <button onClick={() => navigate('/programs')} className="btn-outline text-base px-8 py-4">
                Explore Programs
              </button>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-lime-400 to-transparent" />
        </div>
      </section>
      <section className="py-20 border-y border-dark-600 bg-dark-800">
        <div className="page-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { end: 5000, suffix: '+', label: 'Active Members' },
              { end: 50, suffix: '+', label: 'Expert Trainers' },
              { end: 20, suffix: '+', label: 'Programs' },
              { end: 10, suffix: '+', label: 'Years of Excellence' },
            ].map(({ end, suffix, label }) => (
              <div key={label} className="text-center">
                <p className="font-heading font-900 text-4xl md:text-5xl text-white mb-2">
                  <Counter end={end} suffix={suffix} />
                </p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="page-container">
          <div className="text-center mb-14">
            <span className="section-label block mb-3">What We Offer</span>
            <h2 className="section-subtitle text-white">PREMIUM <span className="text-lime-400">PROGRAMS</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map(({ icon: Icon, name, desc, color }, i) => (
              <motion.div key={name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => navigate('/programs')}
                className="card cursor-pointer group hover:border-lime-400/30 hover:shadow-lime"
              >
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center
                  ${color === 'lime' ? 'bg-lime-400/10 text-lime-400' :
                    color === 'coral' ? 'bg-coral-500/10 text-coral-400' :
                    color === 'blue' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-purple-500/10 text-purple-400'}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-700 text-white text-lg mb-2 group-hover:text-lime-400 transition-colors">{name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                <span className="text-lime-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-3 transition-all">
                  Learn More <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => navigate('/programs')} className="btn-outline">View All Programs</button>
          </div>
        </div>
      </section>
      <section className="py-24 bg-dark-800 border-y border-dark-600">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label block mb-3">Health Tools</span>
              <h2 className="section-subtitle text-white mb-4">CHECK YOUR <span className="text-lime-400">BMI</span></h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Understanding your Body Mass Index is the first step to a healthier lifestyle. Use our calculator to get your results instantly and learn what they mean for your fitness journey.
              </p>
              <div className="space-y-3">
                {['Instant BMI calculation', 'Both metric and imperial units', 'Clear health category breakdown'].map(f => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-lime-400/20 border border-lime-400/40 flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-lime-400" />
                    </div>
                    <span className="text-sm text-gray-400">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <BMICalc />
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="page-container">
          <div className="text-center mb-14">
            <span className="section-label block mb-3">Our Experts</span>
            <h2 className="section-subtitle text-white">ELITE <span className="text-lime-400">TRAINERS</span></h2>
          </div>
          {trainers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trainers.map((t, i) => (
                <motion.div key={t._id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="card group text-center hover:border-lime-400/30"
                >
                  <div className="w-20 h-20 rounded-2xl bg-lime-gradient mx-auto mb-4 flex items-center justify-center shadow-lime">
                    <span className="font-heading font-900 text-2xl text-dark-900">{t.name[0]}</span>
                  </div>
                  <h3 className="font-heading font-700 text-white text-lg">{t.name}</h3>
                  <p className="text-lime-400 text-xs font-semibold uppercase tracking-wider mt-1 mb-2">{t.specialization}</p>
                  <p className="text-gray-500 text-xs">{t.experience} years experience</p>
                  {t.rating > 0 && (
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-gray-400">{t.rating}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-lime-400/10 border border-lime-400/20 flex items-center justify-center mx-auto mb-4">
                <Users className="w-9 h-9 text-lime-400" />
              </div>
              <h3 className="font-heading font-700 text-xl text-white mb-2">Meet Our Trainers Soon</h3>
              <p className="text-gray-500 text-sm">Our elite team is being onboarded. Check back shortly!</p>
            </div>
          )}
          <div className="text-center mt-10">
            <button onClick={() => navigate('/contact')} className="btn-primary">Book a Trainer</button>
          </div>
        </div>
      </section>
      <section className="py-24 bg-dark-800 border-y border-dark-600">
        <div className="page-container">
          <div className="text-center mb-14">
            <span className="section-label block mb-3">Pricing</span>
            <h2 className="section-subtitle text-white">MEMBERSHIP <span className="text-lime-400">PLANS</span></h2>
            <p className="text-gray-500 mt-3">Choose the plan that fits your goals and budget</p>
          </div>
          {plans.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {plans.slice(0, 3).map((plan, i) => (
                <motion.div key={plan._id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className={`card relative ${plan.isPopular ? 'border-lime-400/40 ring-1 ring-lime-400/20' : ''}`}
                >
                  {plan.isPopular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime-gradient text-dark-900 text-xs font-bold uppercase px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-heading font-700 text-xl text-white mb-1">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-1">
                    <span className="font-heading font-900 text-4xl text-white">₹{plan.price}</span>
                    <span className="text-gray-500 text-sm mb-1">/{plan.duration} {plan.durationType}</span>
                  </div>
                  {plan.description && <p className="text-gray-500 text-sm mb-4">{plan.description}</p>}
                  <ul className="space-y-2 mb-6">
                    {plan.features?.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-4 h-4 rounded-full bg-lime-400/15 flex items-center justify-center flex-shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-lime-400" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => navigate(`/register?plan=${plan._id}`)}
                    className={plan.isPopular ? 'btn-primary w-full' : 'btn-outline w-full'}>
                    Join Now
                  </button>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 mb-4">Plans coming soon. Contact us for pricing.</p>
              <button onClick={() => navigate('/contact')} className="btn-primary">Contact Us</button>
            </div>
          )}
          <div className="text-center mt-10">
            <button onClick={() => navigate('/membership')} className="btn-ghost text-gray-400 hover:text-white">
              View All Plans <ChevronRight className="w-4 h-4 inline" />
            </button>
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="section-label block mb-3">Why Choose Us</span>
              <h2 className="section-subtitle text-white mb-6">THE <span className="text-lime-400">ELITE</span><br />DIFFERENCE</h2>
              <div className="space-y-5">
                {[
                  { icon: Trophy, title: 'Award-Winning Trainers', desc: 'Certified professionals with proven track records of transformation.' },
                  { icon: Zap, title: 'Advanced Equipment', desc: 'State-of-the-art machines and free weights for every need.' },
                  { icon: Clock, title: 'Flexible Hours', desc: 'Open 5 AM to 11 PM so your schedule never holds you back.' },
                  { icon: Users, title: 'Community Driven', desc: 'Join a motivated community that pushes you to your best.' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-lime-400/20 transition-colors">
                      <Icon className="w-5 h-5 text-lime-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-lime-400/10 via-dark-700 to-coral-500/10 border border-dark-500 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-lime-gradient mx-auto mb-6 flex items-center justify-center shadow-lime-lg animate-float">
                    <Dumbbell className="w-12 h-12 text-dark-900" strokeWidth={2} />
                  </div>
                  <p className="font-heading font-900 text-3xl text-white">10+ Years</p>
                  <p className="text-gray-500 text-sm mt-1">Of Excellence</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 card p-4 w-40">
                <p className="font-heading font-900 text-2xl text-lime-400">98%</p>
                <p className="text-xs text-gray-500 mt-0.5">Member Satisfaction</p>
              </div>
              <div className="absolute -top-4 -left-4 card p-4 w-40">
                <p className="font-heading font-900 text-2xl text-white">5000+</p>
                <p className="text-xs text-gray-500 mt-0.5">Success Stories</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-dark-800 border-t border-dark-600">
        <div className="page-container text-center">
          <span className="section-label block mb-3">Stay Updated</span>
          <h2 className="font-heading font-900 text-3xl md:text-4xl text-white mb-3">
            GET FITNESS TIPS & <span className="text-lime-400">EXCLUSIVE OFFERS</span>
          </h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Join our newsletter and be the first to know about new programs, promotions, and fitness insights.</p>
          <Newsletter />
        </div>
      </section>
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 bg-lime-400/3 blur-3xl" />
        </div>
        <div className="page-container relative text-center">
          <h2 className="section-title text-white mb-4">
            READY TO <span className="text-lime-400 text-glow">BEGIN?</span>
          </h2>
          <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto">Take the first step toward your best self. Sign up today and unlock your full potential.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => navigate('/register')} className="btn-primary text-base px-10 py-4">
              Join GymPro <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => navigate('/contact')} className="btn-outline text-base px-10 py-4">
              Talk to Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
