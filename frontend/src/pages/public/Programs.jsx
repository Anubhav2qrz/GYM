import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Flame, Heart, Target, Wind, User, ChevronRight, Clock, Zap, BarChart2 } from 'lucide-react';
const programs = [
  {
    id: 'muscle', category: 'strength', icon: Dumbbell, name: 'Muscle Gain', color: 'lime',
    difficulty: 'Intermediate', duration: '60 min', frequency: '4x/week',
    desc: 'Progressive overload programs designed to build lean muscle mass through compound lifts, isolation work, and optimal recovery.',
    highlights: ['Compound & Isolation Lifts', 'Progressive Overload', 'Nutritional Guidance', 'Tracking App'],
  },
  {
    id: 'loss', category: 'cardio', icon: Flame, name: 'Weight Loss', color: 'coral',
    difficulty: 'Beginner', duration: '45 min', frequency: '5x/week',
    desc: 'High-intensity cardio and metabolic conditioning workouts to torch fat and reveal your best physique.',
    highlights: ['HIIT Circuits', 'Calorie Tracking', 'Diet Planning', 'Weekly Assessments'],
  },
  {
    id: 'cardio', category: 'cardio', icon: Heart, name: 'Cardio Fitness', color: 'blue',
    difficulty: 'Beginner', duration: '40 min', frequency: '3x/week',
    desc: 'Build cardiovascular endurance through running, cycling, rowing, and aerobic training for peak heart health.',
    highlights: ['Treadmill Programs', 'Cycling Sessions', 'Heart Rate Zones', 'Endurance Tracking'],
  },
  {
    id: 'yoga', category: 'flexibility', icon: Wind, name: 'Yoga & Mindfulness', color: 'purple',
    difficulty: 'All Levels', duration: '60 min', frequency: '3x/week',
    desc: 'Balance strength and serenity with guided yoga sessions that improve flexibility, posture, and mental clarity.',
    highlights: ['Hatha & Vinyasa', 'Breathwork', 'Meditation', 'Flexibility Tracking'],
  },
  {
    id: 'pt', category: 'personal', icon: User, name: 'Personal Training', color: 'lime',
    difficulty: 'Custom', duration: '60 min', frequency: 'Custom',
    desc: 'One-on-one sessions with a dedicated trainer who builds a fully personalized plan around your goals and lifestyle.',
    highlights: ['1-on-1 Attention', 'Custom Program', 'Form Coaching', 'Priority Booking'],
  },
  {
    id: 'hiit', category: 'cardio', icon: Zap, name: 'HIIT Training', color: 'coral',
    difficulty: 'Advanced', duration: '30 min', frequency: '3x/week',
    desc: 'Short, explosive training sessions that maximize fat burn and performance in minimal time.',
    highlights: ['Tabata Intervals', 'Metabolic Boosts', 'Afterburn Effect', 'Group Classes'],
  },
];
const categories = [
  { id: 'all', label: 'All Programs' },
  { id: 'strength', label: 'Strength' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'flexibility', label: 'Flexibility' },
  { id: 'personal', label: 'Personal' },
];
const colorMap = {
  lime: 'bg-lime-400/10 text-lime-400 border-lime-400/20',
  coral: 'bg-coral-500/10 text-coral-400 border-coral-500/20',
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
};
const Programs = () => {
  const [active, setActive] = useState('all');
  const navigate = useNavigate();
  const filtered = active === 'all' ? programs : programs.filter(p => p.category === active);
  return (
    <div className="bg-dark-900 pt-20">
      <section className="py-24 bg-grid relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-lime-400/5 rounded-full blur-3xl" />
        <div className="page-container text-center relative">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section-label block mb-3">
            What We Offer
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="section-title text-white mb-4">
            TRAINING <span className="text-lime-400">PROGRAMS</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto">
            From beginner to elite — we have a program designed exactly for your goals.
          </motion.p>
        </div>
      </section>
      <section className="py-16">
        <div className="page-container">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setActive(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold uppercase tracking-wide transition-all ${
                  active === cat.id ? 'bg-lime-400 text-dark-900' : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
                }`}>
                {cat.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.div key={p.id}
                layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07 }}
                className="card group hover:border-lime-400/30 hover:shadow-lime flex flex-col"
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${colorMap[p.color]}`}>
                  <p.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-700 text-xl text-white mb-2 group-hover:text-lime-400 transition-colors">{p.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>
                <div className="flex gap-3 mb-5 flex-wrap">
                  <span className="flex items-center gap-1.5 text-xs text-gray-500"><Clock className="w-3.5 h-3.5 text-lime-400" />{p.duration}</span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500"><BarChart2 className="w-3.5 h-3.5 text-lime-400" />{p.difficulty}</span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500"><Target className="w-3.5 h-3.5 text-lime-400" />{p.frequency}</span>
                </div>
                <ul className="space-y-1.5 mb-5">
                  {p.highlights.map(h => (
                    <li key={h} className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-lime-400" />
                      {h}
                    </li>
                  ))}
                </ul>
                <button onClick={() => navigate('/register')} className="btn-outline w-full text-sm gap-1.5">
                  Get Started <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
          <div className="mt-14 p-8 card text-center border-lime-400/20">
            <h3 className="font-heading font-700 text-2xl text-white mb-2">Not sure which plan is right?</h3>
            <p className="text-gray-500 mb-6">Compare our membership plans or talk to a trainer for a personalized recommendation.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => navigate('/membership')} className="btn-primary">Compare Plans</button>
              <button onClick={() => navigate('/contact')} className="btn-outline">Talk to Expert</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Programs;
