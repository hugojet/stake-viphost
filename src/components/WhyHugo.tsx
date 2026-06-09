import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TELEGRAM_URL = 'https://t.me/hugo_lossback_bot'

function AnimatedSection({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const advantages = [
  { icon: '🎯', title: 'Direct VIP Team Access', desc: 'Hugo has a direct line to Stake\'s VIP operations department — not standard support. Issues, limit requests, and deal negotiations are handled at the right level, immediately.' },
  { icon: '💼', title: 'Authorized Campaign Manager', desc: 'Hugo is not an affiliate link reseller. He is an authorized Stake campaign manager with a B2B relationship with Stake\'s VIP team — which means real deal-making power and accountability for your experience.' },
  { icon: '⚡', title: 'Instant Host Activation', desc: 'Skip the Platinum 4 grind. Hugo can activate your dedicated VIP Host arrangement within 24–48 hours of verification — regardless of your current rank on Stake.' },
  { icon: '🔧', title: 'Custom Deal Structures', desc: 'Standard affiliate links offer identical deals to everyone. Hugo negotiates your host deal based on your actual deposit volume, game preferences, and activity patterns — a genuinely personalized arrangement.' },
  { icon: '📈', title: 'Bet Limit Unlocks', desc: 'High rollers frequently hit betting limits that standard players cannot remove. Hugo can request and obtain bet limit increases for qualified clients — a service unavailable through any standard channel.' },
  { icon: '🤝', title: 'Long-term Partnership', desc: 'Hugo\'s business depends on your long-term satisfaction and continued play. As your volume grows, your lossback rate and host benefits are reviewed and improved — this is a relationship, not a transaction.' },
]

export default function WhyHugo() {
  return (
    <section id="why-hugo" className="py-24 bg-stake-card/30">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Personal Service</span>
            <h2 className="section-heading mt-2">
              Why Get Your Host Through{' '}
              <span className="text-gradient">Hugo?</span>
            </h2>
            <p className="section-subheading mx-auto mt-4">
              The difference between a standard affiliate link and a dedicated campaign manager
              is the difference between a generic deal and a personalized VIP Host.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Profile card */}
          <AnimatedSection className="lg:col-span-1">
            <div className="card border-2 border-stake-green/40 text-center sticky top-8 shadow-green-glow-sm">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-stake-green/30 to-stake-green/10 border-2 border-stake-green/40 flex items-center justify-center mx-auto mb-4">
                <svg className="w-14 h-14 text-stake-green" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-1">Hugo</h3>
              <div className="green-badge mb-4 mx-auto w-fit">Stake Campaign Manager</div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Official Stake.com campaign manager with direct VIP team access. Specialized in
                setting up dedicated VIP Host arrangements for serious players — from first-time
                hosts to full Whale-tier packages.
              </p>
              <div className="space-y-3 text-sm text-left">
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  Verified Stake campaign manager
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  100+ high rollers onboarded
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  Average response time: &lt;2 hours
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  Multilingual support
                </div>
              </div>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full mt-6 justify-center"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                </svg>
                Activate My VIP Host
              </a>
            </div>
          </AnimatedSection>

          {/* Why Hugo text + advantages grid */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedSection className="prose-custom text-slate-300 leading-relaxed">
              <p className="text-lg">
                When you sign up for Stake.com through a standard affiliate link, you get whatever
                welcome bonus is running that month. No one is managing your account. No one is
                watching your losses. No one is negotiating on your behalf. You are one of millions
                of referred players, completely indistinguishable from anyone else.
              </p>
              <p>
                Hugo's role as an <strong className="text-white">authorized Stake campaign manager</strong>{' '}
                is fundamentally different. A campaign manager operates through a direct B2B
                relationship with Stake's VIP operations team — not the standard support department.
                This gives Hugo the leverage to negotiate host arrangements, lossback rates, and
                reload structures that simply cannot be accessed through standard channels or even
                through the normal Platinum 4 progression.
              </p>
              <p>
                This distinction matters in concrete financial terms. The difference between
                receiving no host and receiving a 15% lossback arrangement on a player losing
                $5,000 per month is{' '}
                <strong className="text-white">$750 per month — $9,000 per year</strong> in
                directly recovered losses. Add reload bonuses, proactively claimed weekly and
                monthly rewards, and the total recovery figure is significantly higher still.
              </p>
              <p>
                Beyond the financial calculus, Hugo provides genuine concierge-level service:
                proactive communication, rapid issue resolution, and a long-term partnership
                model where your benefits grow as your volume grows. This is not a transactional
                referral — it is a professional working relationship with someone whose income
                depends on your satisfaction and continued engagement.
              </p>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-4">
              {advantages.map((adv, i) => (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="card hover:border-stake-green/30 transition-colors duration-300"
                >
                  <div className="flex gap-3">
                    <span className="text-2xl flex-shrink-0" aria-hidden="true">{adv.icon}</span>
                    <div>
                      <h4 className="font-bold text-white mb-1">{adv.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{adv.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
