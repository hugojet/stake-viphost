import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TELEGRAM_URL = 'https://t.me/hugo_lossback_bot'

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="claim" className="py-24 relative overflow-hidden bg-stake-darker">
      <div className="absolute inset-0 bg-green-glow opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(0,230,118,0.4) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,230,118,0.4) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 section-container text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          {/* Urgency badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-2 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" aria-hidden="true" />
              Limited host spots — reserved for qualifying profiles only
            </span>
          </div>

          <h2 className="section-heading mb-6">
            Ready to Activate Your{' '}
            <span className="text-gradient">Stake VIP Host</span>?
          </h2>

          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            If you play regularly on Stake.com and have never had a dedicated VIP Host, you are
            leaving real money on the table every single week. Your net losses go unrecovered.
            Your bonuses go unclaimed. Your reloads go unconfigured. The players at the top of
            the leaderboard are not smarter or luckier than you — they simply have the right deal
            structure in place.
          </p>
          <p className="text-slate-300 text-lg leading-relaxed mb-10">
            Hugo's exclusive Stake VIP Host program gives you a dedicated host from day one:
            weekly lossback up to 20%, custom reloads after losing sessions, proactive bonus
            management, direct VIP support, and a long-term partnership designed around your
            playing profile. Onboarding takes 24–48 hours. The only question is how many weeks
            of unrecovered losses you want to leave behind before taking action.
          </p>

          {/* Main CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xl px-10 py-5 animate-pulse-green"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
              </svg>
              Activate My VIP Host Now
            </a>
          </div>

          <p className="text-slate-500 text-sm">
            Have questions?{' '}
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stake-green hover:text-stake-green-light underline transition-colors"
            >
              Message Hugo directly on Telegram @hugo_lossback_bot
            </a>
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-slate-500">
            {[
              '✅ Zero wagering requirements',
              '🔐 100% confidential',
              '⚡ Active in 24–48 hours',
              '💰 Weekly crypto payouts',
              '👑 Dedicated personal host',
            ].map(item => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
