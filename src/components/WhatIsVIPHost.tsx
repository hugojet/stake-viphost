import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const hostRoles = [
  {
    feature: 'Lossback on net losses',
    host: { value: '✅ 5–20% weekly', highlight: true },
    noHost: { value: '❌ None', highlight: false },
  },
  {
    feature: 'Custom reloads',
    host: { value: '✅ After losing sessions', highlight: true },
    noHost: { value: '❌ Generic only', highlight: false },
  },
  {
    feature: 'Bonus follow-up',
    host: { value: '✅ Proactive alerts', highlight: true },
    noHost: { value: '❌ Manual claim only', highlight: false },
  },
  {
    feature: 'Account support',
    host: { value: '✅ Direct VIP line', highlight: true },
    noHost: { value: '❌ Standard queue', highlight: false },
  },
  {
    feature: 'Bet limit removal',
    host: { value: '✅ Negotiable', highlight: true },
    noHost: { value: '❌ Not available', highlight: false },
  },
  {
    feature: 'Rank required',
    host: { value: '✅ None (via Hugo)', highlight: true },
    noHost: { value: '⚠ Platinum 4+', highlight: false },
  },
]

export default function WhatIsVIPHost() {
  return (
    <section id="what-is-vip-host" className="py-24 bg-stake-dark">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Education</span>
            <h2 className="section-heading mt-2">
              What Is a <span className="text-gradient">Stake VIP Host</span>?
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Understanding the role of a personal host, how lossback works, and why serious
              players never play without one.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text content */}
          <AnimatedSection>
            <div className="prose-custom space-y-6 text-slate-300 leading-relaxed">
              <p className="text-lg">
                A <strong className="text-white">Stake VIP Host</strong> is a dedicated account
                manager assigned specifically to your profile. Unlike standard support — which
                operates reactively, responding to tickets — your host works proactively, monitoring
                your gameplay and taking action on your behalf without you needing to ask.
              </p>

              <div className="space-y-4">
                <div className="card border-l-4 border-l-stake-green">
                  <h3 className="font-bold text-white text-lg mb-2">Reloads — Fuel After Tough Sessions</h3>
                  <p>
                    When you have a losing session, your host sets up a <em>reload</em>: bonus funds
                    credited to your Stake account to keep your balance alive and reward your
                    continued play. Unlike standard casino bonuses, these reloads are calibrated to
                    your profile. A player depositing $500/month receives a proportionally different
                    reload than a player depositing $20,000/month. Your host manages this
                    automatically — you play, they handle the rest.
                  </p>
                </div>

                <div className="card border-l-4 border-l-stake-green">
                  <h3 className="font-bold text-white text-lg mb-2">Lossback — Cash Back on Net Losses</h3>
                  <p>
                    Lossback is calculated on your <strong className="text-white">Net Gaming Revenue (NGR)</strong>:
                    the difference between what you deposited and what you withdrew. If you deposit
                    $1,000 and lose it, your NGR is $1,000 and your lossback applies. If in the next
                    session you win back $1,000, your NGR returns to zero — no lossback until you
                    accumulate new net losses beyond that point. Lossback only rewards genuine new
                    losses, ensuring the deal remains sustainable. Your rate ranges from{' '}
                    <strong className="text-white">5% to 20%</strong> depending on your monthly
                    deposit volume.
                  </p>
                </div>

                <div className="card">
                  <h3 className="font-bold text-white text-lg mb-2">Bonus Management — Never Miss a Claim</h3>
                  <p>
                    Stake.com offers weekly rakeback, monthly bonuses, level-up rewards, and daily
                    promotions. Most players — especially high-volume ones focused on playing — forget
                    to manually claim these. Your host tracks your unclaimed bonuses and either alerts
                    you or triggers the claim directly. Over a month, the cumulative value of these
                    recovered bonuses is often hundreds of dollars for active players.
                  </p>
                </div>

                <div className="card">
                  <h3 className="font-bold text-white text-lg mb-2">VIP Support — Direct Escalation, No Queue</h3>
                  <p>
                    Any account issue — a withdrawal delay, a disputed game result, a bet limit that
                    needs raising — goes directly to your host, who escalates to Stake's VIP
                    operations team immediately. No support tickets. No waiting in a general queue.
                    High-value players at major casinos have always had this service; now you do too.
                  </p>
                </div>
              </div>

              <p>
                Normally, this level of service is gated behind{' '}
                <strong className="text-white">Platinum 4</strong> — a rank that requires months
                of documented high-volume play on Stake. Through Hugo's campaign manager
                relationship with the Stake VIP team, qualifying players can access a dedicated
                host immediately, regardless of their current rank. This is the fundamental value
                proposition: you receive the same service that the casino's top spenders get,
                from day one.
              </p>
              <p>
                The difference is not trivial. A player losing $5,000/month who receives a 15%
                lossback, tailored reloads, and never misses a bonus is recovering{' '}
                <strong className="text-stake-green">$750+ per month</strong> in direct cash — money
                that would otherwise disappear into the house edge permanently. Multiply that over
                a year and the economics are transformative.
              </p>
            </div>
          </AnimatedSection>

          {/* SVG host flow diagram + quick stats */}
          <AnimatedSection>
            <div className="sticky top-8 space-y-8">
              <div className="card p-8">
                <h3 className="text-xl font-bold text-white mb-6 text-center">How Your VIP Host Works</h3>
                <svg viewBox="0 0 400 380" className="w-full max-w-sm mx-auto" aria-label="Diagram showing the VIP Host workflow">
                  {/* Player */}
                  <rect x="140" y="10" width="120" height="50" rx="12" fill="#1a2634" stroke="#00e676" strokeWidth="2"/>
                  <text x="200" y="30" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">YOU (PLAYER)</text>
                  <text x="200" y="48" textAnchor="middle" fill="#94a3b8" fontSize="10">Play on Stake.com</text>

                  {/* Arrow down to host */}
                  <line x1="200" y1="60" x2="200" y2="100" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4"/>
                  <polygon points="194,96 200,108 206,96" fill="#94a3b8"/>

                  {/* VIP Host */}
                  <rect x="120" y="108" width="160" height="55" rx="12" fill="#1a2634" stroke="#00e676" strokeWidth="2"/>
                  <text x="200" y="130" textAnchor="middle" fill="#00e676" fontSize="13" fontWeight="bold">YOUR VIP HOST</text>
                  <text x="200" y="148" textAnchor="middle" fill="#94a3b8" fontSize="10">Hugo — Campaign Manager</text>
                  <text x="200" y="160" textAnchor="middle" fill="#94a3b8" fontSize="9">Monitors your activity 24/7</text>

                  {/* Three branches from host */}
                  {/* Lossback */}
                  <line x1="155" y1="163" x2="70" y2="210" stroke="#00e676" strokeWidth="1.5" strokeDasharray="4"/>
                  <rect x="10" y="210" width="115" height="55" rx="10" fill="#1a2634" stroke="#00e676" strokeWidth="1.5"/>
                  <text x="67" y="230" textAnchor="middle" fill="#00e676" fontSize="10" fontWeight="bold">LOSSBACK</text>
                  <text x="67" y="246" textAnchor="middle" fill="#94a3b8" fontSize="9">5–20% of net losses</text>
                  <text x="67" y="258" textAnchor="middle" fill="#94a3b8" fontSize="9">Paid weekly in crypto</text>

                  {/* Reloads */}
                  <line x1="200" y1="163" x2="200" y2="210" stroke="#00e676" strokeWidth="1.5" strokeDasharray="4"/>
                  <rect x="140" y="210" width="120" height="55" rx="10" fill="#1a2634" stroke="#00e676" strokeWidth="1.5"/>
                  <text x="200" y="230" textAnchor="middle" fill="#00e676" fontSize="10" fontWeight="bold">RELOADS</text>
                  <text x="200" y="246" textAnchor="middle" fill="#94a3b8" fontSize="9">After losing sessions</text>
                  <text x="200" y="258" textAnchor="middle" fill="#94a3b8" fontSize="9">Calibrated to your profile</text>

                  {/* Bonuses */}
                  <line x1="245" y1="163" x2="320" y2="210" stroke="#00e676" strokeWidth="1.5" strokeDasharray="4"/>
                  <rect x="270" y="210" width="115" height="55" rx="10" fill="#1a2634" stroke="#00e676" strokeWidth="1.5"/>
                  <text x="327" y="230" textAnchor="middle" fill="#00e676" fontSize="10" fontWeight="bold">BONUSES</text>
                  <text x="327" y="246" textAnchor="middle" fill="#94a3b8" fontSize="9">Weekly, monthly</text>
                  <text x="327" y="258" textAnchor="middle" fill="#94a3b8" fontSize="9">Never missed again</text>

                  {/* Converging arrows back to player */}
                  <line x1="67" y1="265" x2="67" y2="320" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3"/>
                  <line x1="200" y1="265" x2="200" y2="320" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3"/>
                  <line x1="327" y1="265" x2="327" y2="320" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3"/>
                  <line x1="67" y1="320" x2="327" y2="320" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3"/>
                  <line x1="200" y1="320" x2="200" y2="345" stroke="#00e676" strokeWidth="2" strokeDasharray="4"/>
                  <polygon points="194,341 200,353 206,341" fill="#00e676"/>

                  {/* Result */}
                  <rect x="110" y="353" width="180" height="22" rx="8" fill="#00e676" fillOpacity="0.15" stroke="#00e676" strokeWidth="1.5"/>
                  <text x="200" y="368" textAnchor="middle" fill="#00e676" fontSize="11" fontWeight="bold">BACK TO YOUR WALLET</text>
                </svg>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '5–20%', label: 'Lossback rate' },
                  { value: '0×', label: 'Wagering requirements' },
                  { value: '24–48h', label: 'Activation time' },
                  { value: 'Weekly', label: 'Payout schedule' },
                ].map((stat) => (
                  <div key={stat.label} className="card text-center">
                    <div className="text-2xl font-black text-gradient">{stat.value}</div>
                    <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Comparison table: With Host vs Without */}
        <AnimatedSection className="mt-20">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            With VIP Host vs. Without — What You Actually Get
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-stake-border">
            <table className="w-full text-sm" role="table" aria-label="Comparison of playing with vs without a VIP Host">
              <thead>
                <tr className="border-b border-stake-border bg-stake-card">
                  <th className="text-left py-4 px-6 text-slate-400 font-medium" scope="col">Feature</th>
                  <th className="text-center py-4 px-4 text-stake-green font-bold" scope="col">With VIP Host ✓</th>
                  <th className="text-center py-4 px-4 text-slate-400 font-medium" scope="col">Without Host</th>
                </tr>
              </thead>
              <tbody>
                {hostRoles.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-stake-border/50 ${i % 2 === 0 ? 'bg-stake-darker/30' : ''}`}>
                    <td className="py-3 px-6 text-slate-300 font-medium">{row.feature}</td>
                    <td className={`py-3 px-4 text-center font-semibold ${row.host.highlight ? 'text-stake-green' : 'text-white'}`}>
                      {row.host.value}
                    </td>
                    <td className="py-3 px-4 text-center text-slate-500">{row.noHost.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
