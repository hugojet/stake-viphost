import { useState, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TELEGRAM_URL = 'https://t.me/hugo_lossback_bot'

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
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

function formatMoney(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`
  return `$${n.toFixed(0)}`
}

type Tier = 'entry' | 'highroller' | 'whale'

const tierConfig: Record<Tier, { label: string; lossback: number; desc: string }> = {
  entry: { label: 'Entry Host', lossback: 0.07, desc: '~7% lossback' },
  highroller: { label: 'High Roller', lossback: 0.12, desc: '~12% lossback' },
  whale: { label: 'Whale 🐋', lossback: 0.20, desc: '20% lossback' },
}

export default function Calculator() {
  const [monthlyDeposit, setMonthlyDeposit] = useState(5000)
  const [houseEdge, setHouseEdge] = useState(3)
  const [tier, setTier] = useState<Tier>('highroller')

  const lossbackPct = tierConfig[tier].lossback
  const baseHouseEdge = houseEdge / 100

  const results = useMemo(() => {
    const monthlyLoss = monthlyDeposit * baseHouseEdge
    const monthlyLossback = monthlyLoss * lossbackPct
    const annualLossback = monthlyLossback * 12
    // Estimated monthly reload value: roughly 5% of monthly deposit, calibrated by tier
    const reloadMultiplier = tier === 'whale' ? 0.06 : tier === 'highroller' ? 0.04 : 0.025
    const monthlyReloads = monthlyDeposit * reloadMultiplier
    const annualReloads = monthlyReloads * 12
    const totalAnnual = annualLossback + annualReloads
    const effectiveEdge = baseHouseEdge * (1 - lossbackPct) * 100
    return { monthlyLoss, monthlyLossback, annualLossback, monthlyReloads, annualReloads, totalAnnual, effectiveEdge }
  }, [monthlyDeposit, baseHouseEdge, lossbackPct, tier])

  return (
    <section id="calculator" className="py-24 bg-stake-dark">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Interactive Tool</span>
            <h2 className="section-heading mt-2">
              Calculate Your <span className="text-gradient">VIP Host Value</span>
            </h2>
            <p className="section-subheading mx-auto mt-4">
              See exactly how much your dedicated Stake VIP Host could return to you —
              between lossback and reload bonuses — based on your playing profile.
            </p>
          </div>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Inputs */}
          <AnimatedSection>
            <div className="card space-y-8">
              <h3 className="text-xl font-bold text-white">Your Playing Profile</h3>

              {/* Monthly deposit slider */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="deposit-slider" className="text-slate-300 font-medium">Monthly Deposit Amount</label>
                  <span className="text-stake-green font-bold text-lg">{formatMoney(monthlyDeposit)}</span>
                </div>
                <input
                  id="deposit-slider"
                  type="range"
                  min={1000}
                  max={200000}
                  step={1000}
                  value={monthlyDeposit}
                  onChange={e => setMonthlyDeposit(Number(e.target.value))}
                  className="w-full h-2 bg-stake-border rounded-full appearance-none cursor-pointer
                             [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                             [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-stake-green
                             [&::-webkit-slider-thumb]:shadow-green-glow-sm [&::-webkit-slider-thumb]:cursor-pointer
                             [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                             [&::-moz-range-thumb]:bg-stake-green [&::-moz-range-thumb]:border-0"
                  aria-valuemin={1000}
                  aria-valuemax={200000}
                  aria-valuenow={monthlyDeposit}
                  aria-label="Monthly deposit amount"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>$1k</span>
                  <span>$200k</span>
                </div>
              </div>

              {/* House edge slider */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="edge-slider" className="text-slate-300 font-medium">Expected House Edge</label>
                  <span className="text-stake-green font-bold text-lg">{houseEdge}%</span>
                </div>
                <input
                  id="edge-slider"
                  type="range"
                  min={1}
                  max={10}
                  step={0.5}
                  value={houseEdge}
                  onChange={e => setHouseEdge(Number(e.target.value))}
                  className="w-full h-2 bg-stake-border rounded-full appearance-none cursor-pointer
                             [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                             [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-stake-green
                             [&::-webkit-slider-thumb]:shadow-green-glow-sm [&::-webkit-slider-thumb]:cursor-pointer
                             [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                             [&::-moz-range-thumb]:bg-stake-green [&::-moz-range-thumb]:border-0"
                  aria-valuemin={1}
                  aria-valuemax={10}
                  aria-valuenow={houseEdge}
                  aria-label="Expected house edge percentage"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>1% (Blackjack)</span>
                  <span>10% (Slots)</span>
                </div>
              </div>

              {/* Tier selector */}
              <div>
                <p className="text-slate-300 font-medium mb-3">Your Host Tier</p>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.entries(tierConfig) as [Tier, typeof tierConfig[Tier]][]).map(([key, cfg]) => (
                    <button
                      key={key}
                      onClick={() => setTier(key)}
                      className={`py-3 px-3 rounded-xl border-2 font-bold text-xs transition-all duration-200 ${
                        tier === key
                          ? 'border-stake-green bg-stake-green/10 text-stake-green'
                          : 'border-stake-border text-slate-400 hover:border-slate-500'
                      }`}
                      aria-pressed={tier === key}
                    >
                      {cfg.label}
                      <div className="text-xs font-normal mt-0.5 opacity-80">{cfg.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                * Lossback is based on net losses (deposits minus withdrawals). Reload estimates are
                indicative and vary by profile. Results illustrate the mathematical benefit of
                having a VIP Host — actual amounts are agreed during onboarding.
              </p>
            </div>
          </AnimatedSection>

          {/* Results */}
          <AnimatedSection>
            <div className="space-y-4">
              <div className="card border-2 border-stake-green/50 bg-stake-green/5">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-stake-green/20 flex items-center justify-center text-stake-green">💚</span>
                  Your VIP Host Returns
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-stake-border/30">
                    <span className="text-slate-400">Estimated Monthly Loss</span>
                    <motion.span
                      key={results.monthlyLoss}
                      initial={{ scale: 1.1, color: '#ffffff' }}
                      animate={{ scale: 1, color: '#f1f5f9' }}
                      className="text-white font-bold text-lg"
                    >
                      {formatMoney(results.monthlyLoss)}
                    </motion.span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-stake-border/30">
                    <span className="text-slate-400">Monthly Lossback ({(lossbackPct * 100).toFixed(0)}%)</span>
                    <motion.span
                      key={results.monthlyLossback}
                      initial={{ scale: 1.15, color: '#00e676' }}
                      animate={{ scale: 1, color: '#00e676' }}
                      className="text-stake-green font-black text-xl"
                    >
                      {formatMoney(results.monthlyLossback)}
                    </motion.span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-stake-border/30">
                    <span className="text-slate-400">Est. Monthly Reloads</span>
                    <motion.span
                      key={results.monthlyReloads}
                      initial={{ scale: 1.1, color: '#00e676' }}
                      animate={{ scale: 1, color: '#00e676' }}
                      className="text-stake-green font-bold text-lg"
                    >
                      {formatMoney(results.monthlyReloads)}
                    </motion.span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-stake-border/30">
                    <span className="text-slate-400">Annual Lossback</span>
                    <motion.span
                      key={results.annualLossback}
                      initial={{ scale: 1.1, color: '#00e676' }}
                      animate={{ scale: 1, color: '#00e676' }}
                      className="text-stake-green font-black text-xl"
                    >
                      {formatMoney(results.annualLossback)}
                    </motion.span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-400">Effective Edge After Lossback</span>
                    <motion.span
                      key={results.effectiveEdge}
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      className="text-white font-bold text-lg"
                    >
                      {results.effectiveEdge.toFixed(2)}%
                      <span className="text-xs text-stake-green ml-1">(vs {houseEdge}%)</span>
                    </motion.span>
                  </div>
                </div>
              </div>

              {/* Total summary */}
              <div className="card bg-gradient-to-br from-stake-green/10 to-stake-card text-center py-8">
                <div className="text-5xl font-black text-gradient mb-2">
                  {formatMoney(results.totalAnnual)}
                </div>
                <div className="text-slate-300 font-medium">Estimated annual recovery (lossback + reloads)</div>
                <div className="mt-4 text-sm text-slate-400">
                  That's{' '}
                  <strong className="text-white">{formatMoney(results.monthlyLossback + results.monthlyReloads)}/month</strong>{' '}
                  returned to your wallet — in crypto, no wagering requirements.
                </div>
              </div>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                </svg>
                Activate My VIP Host
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
