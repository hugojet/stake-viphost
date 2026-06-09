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

const steps = [
  {
    number: 1,
    title: 'Contact Hugo on Telegram',
    desc: 'Send a message to @hugo_lossback_bot. Introduce yourself, describe your playing volume and frequency, and mention that you want a dedicated VIP Host. Hugo responds typically within a few hours.',
    icon: '💬',
  },
  {
    number: 2,
    title: 'Profile Verified & Host Configured',
    desc: 'Hugo will review your Stake activity (screenshots of your stats page are sufficient — no KYC required). Based on your monthly deposit volume, he configures your lossback rate, reload structure, and host arrangement directly with the Stake VIP team.',
    icon: '✅',
  },
  {
    number: 3,
    title: 'Your Host Is Active — Benefits Start Immediately',
    desc: 'Within 24–48 hours, your VIP Host arrangement is live. Lossback begins accruing from the next weekly period. Your host proactively manages your reloads, ensures bonuses are claimed, and is available on Telegram whenever you need support.',
    icon: '🚀',
  },
]

const hostPerks = [
  { icon: '💰', title: 'Weekly Lossback Payments', desc: 'A percentage of your net losses returned to your Stake wallet every week — in crypto, no wagering requirements, no conditions.' },
  { icon: '🔄', title: 'Custom Reload Bonuses', desc: 'Session-based reload funds credited to your account after losing sessions, calibrated to your deposit volume and activity level.' },
  { icon: '🎁', title: 'Proactive Bonus Collection', desc: 'Weekly rakeback, monthly bonuses, level-up rewards — your host ensures every entitled bonus is claimed on time, every time.' },
  { icon: '⚡', title: 'Priority VIP Support', desc: 'Direct escalation to the Stake VIP operations team for any account issue, withdrawal, or game dispute. No queues, no tickets.' },
  { icon: '📊', title: 'Weekly Activity Summary', desc: 'Transparent breakdown every week: total wagers, net losses, lossback credited, reload funds distributed. Full visibility at all times.' },
  { icon: '🔒', title: 'Strict Confidentiality', desc: 'Your deal structure, deposit history, and playing patterns remain completely private. Hugo operates with professional discretion.' },
]

const tiers = [
  {
    id: 'entry',
    label: 'Tier 1',
    name: 'Entry Host',
    lossback: '5–10%',
    deposit: '$1,000 – $10,000/mo',
    exampleDeposit: '$3,000',
    exampleLoss: '$300',
    exampleLossback: '~$15–30',
    annualLossback: '~$180–360',
    highlight: false,
    badge: null,
  },
  {
    id: 'highroller',
    label: 'Tier 2',
    name: 'High Roller',
    lossback: '10–15%',
    deposit: '$10,000 – $50,000/mo',
    exampleDeposit: '$20,000',
    exampleLoss: '$2,000',
    exampleLossback: '~$200–300',
    annualLossback: '~$2,400–3,600',
    highlight: false,
    badge: null,
  },
  {
    id: 'whale',
    label: 'Tier 3',
    name: 'Whale 🐋',
    lossback: 'Up to 20%',
    deposit: '$50,000+/mo',
    exampleDeposit: '$80,000',
    exampleLoss: '$8,000',
    exampleLossback: '~$1,600',
    annualLossback: '~$19,200',
    highlight: true,
    badge: 'BEST DEAL',
  },
]

export default function TheDeal() {
  return (
    <section id="how-it-works" className="py-24 bg-stake-darker">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">The Exclusive Deal</span>
            <h2 className="section-heading mt-2">
              Hugo's Exclusive <span className="text-gradient">VIP Host Program</span>
              <br />— How It Works
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Three simple steps to activate your dedicated Stake VIP Host and start receiving
              lossback, reloads, and concierge service from day one.
            </p>
          </div>
        </AnimatedSection>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-20 relative">
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-stake-green to-transparent opacity-30" aria-hidden="true" />
          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.15}>
              <div className="card text-center relative group hover:border-stake-green/50 transition-colors duration-300">
                <div className="w-16 h-16 rounded-2xl bg-stake-green/10 border border-stake-green/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-stake-green/20 transition-colors">
                  <span className="text-3xl" aria-hidden="true">{step.icon}</span>
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-stake-green text-stake-dark text-sm font-black flex items-center justify-center">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                {step.number < 3 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-stake-green text-2xl z-10" aria-hidden="true">→</div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Tier table */}
        <AnimatedSection className="mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            VIP Host Tiers — Find Your Level
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tiers.map((tier, i) => (
              <AnimatedSection key={tier.id} delay={i * 0.1}>
                <div className={`card border-2 relative overflow-hidden transition-colors duration-300 h-full flex flex-col ${
                  tier.highlight
                    ? 'border-stake-green/60 shadow-green-glow'
                    : 'border-stake-border hover:border-stake-green/40'
                }`}>
                  <div className={`absolute top-0 right-0 rounded-full -translate-y-1/2 translate-x-1/2 ${
                    tier.highlight ? 'w-48 h-48 bg-stake-green/10' : 'w-32 h-32 bg-stake-green/5'
                  }`} aria-hidden="true" />
                  {tier.badge && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-stake-green text-stake-dark text-xs font-black px-2 py-1 rounded-full">{tier.badge}</span>
                    </div>
                  )}
                  <div className="green-badge mb-4">{tier.label}</div>
                  <h4 className="text-2xl font-black text-white mb-2">{tier.name}</h4>
                  <div className="text-3xl font-black text-gradient mb-1">{tier.lossback}</div>
                  <div className="text-slate-400 text-sm mb-6">Weekly lossback</div>
                  <div className="space-y-3 text-sm flex-grow">
                    <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                      <span className="text-slate-400">Monthly Deposits</span>
                      <span className="text-white font-semibold">{tier.deposit}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                      <span className="text-slate-400">Example deposit</span>
                      <span className="text-white font-semibold">{tier.exampleDeposit}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                      <span className="text-slate-400">Example net loss</span>
                      <span className="text-white font-semibold">{tier.exampleLoss}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                      <span className="text-slate-400">Weekly lossback</span>
                      <span className="text-stake-green font-bold">{tier.exampleLossback}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-slate-400">Annual projection</span>
                      <span className="text-stake-green font-bold">{tier.annualLossback}</span>
                    </div>
                  </div>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 justify-center text-sm ${tier.highlight ? 'btn-primary animate-pulse-green' : 'btn-secondary'}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                    </svg>
                    Activate My Host
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500 mt-6">
            * Exact lossback % determined during onboarding based on your profile and activity history.
            Higher-volume players unlock higher rates.
          </p>
        </AnimatedSection>

        {/* VIP Host Perks */}
        <AnimatedSection>
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Everything Included With Your Dedicated VIP Host
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hostPerks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="card flex gap-4 hover:border-stake-green/30 transition-colors duration-300"
              >
                <span className="text-2xl flex-shrink-0" aria-hidden="true">{perk.icon}</span>
                <div>
                  <h4 className="font-bold text-white mb-1">{perk.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{perk.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
