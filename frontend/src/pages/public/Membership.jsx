import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, Star, ArrowRight } from 'lucide-react';
import { plansAPI } from '../../services/api';
import EmptyState from '../../components/ui/EmptyState';
import { Package } from 'lucide-react';
const Membership = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  useEffect(() => {
    plansAPI.getAll({ active: 'true' })
      .then(r => setPlans(r.data.plans || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="bg-dark-900 pt-20">
      <section className="py-24 bg-grid relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-64 bg-lime-400/4 rounded-full blur-3xl" />
        </div>
        <div className="page-container text-center relative">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section-label block mb-3">Pricing</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="section-title text-white mb-4">
            MEMBERSHIP <span className="text-lime-400">PLANS</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto">
            Flexible plans designed for every lifestyle and budget. No hidden fees, cancel anytime.
          </motion.p>
        </div>
      </section>
      <section className="py-16">
        <div className="page-container">
          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="card animate-pulse space-y-4">
                  <div className="h-4 bg-dark-600 rounded w-1/3" />
                  <div className="h-10 bg-dark-600 rounded w-2/3" />
                  <div className="space-y-2">
                    {[1,2,3,4].map(j => <div key={j} className="h-3 bg-dark-600 rounded" />)}
                  </div>
                </div>
              ))}
            </div>
          ) : plans.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No Plans Available Yet"
              description="Our membership plans are being configured. Check back soon or contact us for pricing."
              actionLabel="Contact Us"
              onAction={() => navigate('/contact')}
              className="py-24"
            />
          ) : (
            <>
              <div className={`grid grid-cols-1 ${plans.length === 2 ? 'md:grid-cols-2 max-w-3xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
                {plans.map((plan, i) => (
                  <motion.div key={plan._id}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className={`card relative flex flex-col ${plan.isPopular ? 'border-lime-400/40 ring-1 ring-lime-400/15 shadow-lime' : ''}`}
                  >
                    {plan.isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="flex items-center gap-1 bg-lime-gradient text-dark-900 text-xs font-bold uppercase px-4 py-1 rounded-full">
                          <Star className="w-3 h-3 fill-dark-900" /> Most Popular
                        </span>
                      </div>
                    )}
                    <div className="mb-5">
                      <p className="section-label mb-2">{plan.category?.toUpperCase() || 'STANDARD'}</p>
                      <h3 className="font-heading font-700 text-2xl text-white">{plan.name}</h3>
                      {plan.description && <p className="text-gray-500 text-sm mt-1">{plan.description}</p>}
                    </div>
                    <div className="mb-6">
                      <div className="flex items-end gap-1">
                        <span className="font-heading font-900 text-5xl text-white">₹{plan.price.toLocaleString()}</span>
                        <span className="text-gray-500 text-sm mb-2">/{plan.duration} {plan.durationType}</span>
                      </div>
                    </div>
                    <ul className="space-y-2.5 mb-6 flex-1">
                      {(plan.features || []).map(f => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-gray-400">
                          <Check className="w-4 h-4 text-lime-400 mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                      {plan.features?.length === 0 && (
                        <li className="text-gray-600 text-sm">Full gym access included</li>
                      )}
                    </ul>
                    <button
                      onClick={() => navigate(`/register?plan=${plan._id}`)}
                      className={`w-full gap-2 ${plan.isPopular ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Join Now <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
              <div className="mt-14 text-center">
                <p className="text-gray-600 text-sm mb-4">All plans include: Locker access · WiFi · Parking · Basic amenities</p>
                <button onClick={() => navigate('/contact')} className="btn-ghost text-sm border border-dark-500">
                  Need a custom plan? Contact Us
                </button>
              </div>
            </>
          )}
        </div>
      </section>
      <section className="py-16 bg-dark-800 border-t border-dark-600">
        <div className="page-container">
          <h2 className="section-subtitle text-white text-center mb-10">COMMON <span className="text-lime-400">QUESTIONS</span></h2>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {[
              ['Can I cancel anytime?', 'Yes. Monthly plans can be cancelled with 7 days notice. Annual plans are non-refundable after 30 days.'],
              ['Is there a joining fee?', 'No joining fees for any plan. You only pay the stated plan price.'],
              ['Can I upgrade my plan?', 'Absolutely. Upgrade anytime from your member dashboard with pro-rated billing.'],
              ['Do plans include personal training?', 'Personal Training plans include dedicated 1-on-1 sessions. Other plans can add PT sessions at a discounted rate.'],
            ].map(([q, a]) => (
              <div key={q} className="card hover:border-lime-400/20">
                <h4 className="font-semibold text-white text-sm mb-2">{q}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default Membership;
