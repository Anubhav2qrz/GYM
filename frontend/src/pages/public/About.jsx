import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, Heart, Shield, Award, Users, Target, ArrowRight } from 'lucide-react';
const About = () => {
  const navigate = useNavigate();
  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay },
  });
  return (
    <div className="bg-dark-900 pt-20">
      <section className="py-24 bg-grid relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-lime-400/5 rounded-full blur-3xl" />
        <div className="page-container text-center relative">
          <motion.span {...fadeUp()} className="section-label block mb-4">Our Story</motion.span>
          <motion.h1 {...fadeUp(0.1)} className="section-title text-white mb-6">
            ABOUT <span className="text-lime-400">GYMPRO</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Born out of a passion for fitness and the belief that everyone deserves access to elite training, GymPro has been transforming lives for over a decade.
          </motion.p>
        </div>
      </section>
      <section className="py-24">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fadeUp()}>
              <span className="section-label block mb-3">How We Started</span>
              <h2 className="section-subtitle text-white mb-5">FROM A DREAM TO <span className="text-lime-400">REALITY</span></h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                GymPro began in 2014 with a single gym floor and three trainers driven by one mission: make elite fitness accessible to everyone. What started as a small local gym quickly became a movement.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Today, we operate a world-class facility equipped with the latest technology, a team of certified experts, and a community of thousands who train together every day.
              </p>
              <button onClick={() => navigate('/programs')} className="btn-primary gap-2">
                Explore Programs <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
            <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 gap-4">
              {[
                { icon: Award, title: 'Award Winning', desc: 'Recognized as top fitness facility 5 years in a row', color: 'lime' },
                { icon: Users, title: '5000+ Members', desc: 'A thriving community of dedicated athletes', color: 'coral' },
                { icon: Heart, title: 'Health First', desc: 'Holistic approach to physical and mental wellness', color: 'blue' },
                { icon: Target, title: 'Goal Focused', desc: 'Every program designed around your specific targets', color: 'purple' },
              ].map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="card hover:border-lime-400/30">
                  <div className={`w-9 h-9 rounded-xl mb-3 flex items-center justify-center
                    ${color === 'lime' ? 'bg-lime-400/10 text-lime-400' :
                      color === 'coral' ? 'bg-coral-500/10 text-coral-400' :
                      color === 'blue' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-purple-500/10 text-purple-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="font-semibold text-white text-sm mb-1">{title}</h4>
                  <p className="text-gray-600 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-dark-800 border-y border-dark-600">
        <div className="page-container">
          <div className="text-center mb-14">
            <span className="section-label block mb-3">Our Foundation</span>
            <h2 className="section-subtitle text-white">MISSION, VISION <span className="text-lime-400">& VALUES</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'Our Mission', color: 'lime', text: 'To empower every individual to discover their physical and mental peak through world-class training, expert guidance, and an unmatched fitness community.' },
              { icon: Zap, title: 'Our Vision', color: 'coral', text: 'To be the most trusted fitness brand in the world — where technology meets human potential and every member achieves extraordinary results.' },
              { icon: Shield, title: 'Our Values', color: 'blue', text: 'Excellence, Integrity, Inclusivity, Innovation, and Community. These five pillars guide everything we do — from program design to member care.' },
            ].map(({ icon: Icon, title, text, color }, i) => (
              <motion.div key={title} {...fadeUp(i * 0.1)} className="card text-center hover:border-lime-400/30">
                <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center
                  ${color === 'lime' ? 'bg-lime-400/10 text-lime-400' :
                    color === 'coral' ? 'bg-coral-500/10 text-coral-400' :
                    'bg-blue-500/10 text-blue-400'}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-700 text-xl text-white mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="page-container">
          <div className="text-center mb-14">
            <span className="section-label block mb-3">World-Class</span>
            <h2 className="section-subtitle text-white">OUR <span className="text-lime-400">FACILITIES</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Strength Zone', 'Cardio Studio', 'Yoga Hall', 'Pool & Spa', 'Nutrition Bar', 'Recovery Room'].map((f, i) => (
              <motion.div key={f} {...fadeUp(i * 0.05)}
                className="card text-center hover:border-lime-400/30 hover:shadow-lime py-8 cursor-default">
                <div className="font-heading font-700 text-3xl text-lime-400 mb-2">{String(i + 1).padStart(2, '0')}</div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{f}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-dark-800 border-t border-dark-600">
        <div className="page-container text-center">
          <h2 className="section-subtitle text-white mb-4">READY TO JOIN THE <span className="text-lime-400">FAMILY?</span></h2>
          <p className="text-gray-500 mb-8">Become part of our growing community of champions.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => navigate('/register')} className="btn-primary px-8">Get Started</button>
            <button onClick={() => navigate('/contact')} className="btn-outline px-8">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
};
export default About;
