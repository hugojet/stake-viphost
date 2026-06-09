import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function useCounter(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])
  return count
}

function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const count = useCounter(value, inView)
  return (
    <div ref={ref} className="card text-center py-8">
      <div className="text-4xl font-black text-gradient">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-slate-400 mt-2 font-medium">{label}</div>
    </div>
  )
}

const cryptos = [
  { name: 'Bitcoin', symbol: 'BTC', color: '#F7931A' },
  { name: 'Ethereum', symbol: 'ETH', color: '#627EEA' },
  { name: 'Tether', symbol: 'USDT', color: '#26A17B' },
  { name: 'Litecoin', symbol: 'LTC', color: '#BFBBBB' },
  { name: 'Ripple', symbol: 'XRP', color: '#00AAE4' },
  { name: 'Dogecoin', symbol: 'DOGE', color: '#C2A633' },
  { name: 'Tron', symbol: 'TRX', color: '#EF0027' },
  { name: 'Solana', symbol: 'SOL', color: '#9945FF' },
]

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

export default function AboutStake() {
  return (
    <section id="about-stake" className="py-24 bg-stake-card/30">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">About The Platform</span>
            <h2 className="section-heading mt-2">
              Why <span className="text-gradient">Stake.com</span> Is the World's
              <br />Most Trusted Crypto Casino
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Before committing to any deal, you need to know the platform you're playing on.
              Here's why Stake is the undisputed leader in crypto gambling — and why its VIP
              host program is worth accessing at the highest level.
            </p>
          </div>
        </AnimatedSection>

        {/* Stats */}
        <AnimatedSection className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <AnimatedCounter value={2} suffix="B+" label="Monthly wagering volume ($)" />
          <AnimatedCounter value={3000000} suffix="+" label="Active players worldwide" />
          <AnimatedCounter value={5000} suffix="+" label="Casino games available" />
          <AnimatedCounter value={7} suffix="×" label="Years as industry #1" />
        </AnimatedSection>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <AnimatedSection>
            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p className="text-lg">
                <strong className="text-white">Stake.com</strong> was founded in 2017 by Ed Craven and
                Bijan Tehrani, two Australian entrepreneurs who set out to build the most
                transparent, fair, and enjoyable crypto gambling platform ever created. Within three
                years, Stake had grown to become the single highest-volume online casino in the world
                by wagering, regularly recording over{' '}
                <strong className="text-white">$2 billion in monthly bets</strong>.
              </p>
              <p>
                Stake operates under a <strong className="text-white">Curacao gaming licence</strong>,
                one of the most recognized regulatory frameworks in online gambling.
                Every in-house game is{' '}
                <strong className="text-white">provably fair</strong> — players can independently
                verify every single bet outcome using cryptographic hashes. This transparency is
                unmatched in traditional casino environments and is a core reason serious, high-volume
                gamblers trust Stake with their capital.
              </p>
              <p>
                Stake is crypto-native from the ground up. Deposits and withdrawals in Bitcoin,
                Ethereum, USDT, Litecoin, and many other cryptocurrencies are processed{' '}
                <strong className="text-white">within minutes</strong>, with no fiat conversion
                friction. For players receiving weekly lossback and reload payments from their VIP
                Host, this speed and privacy is essential — funds hit your wallet fast, every time.
              </p>
              <p>
                The platform has cultivated a massive community through high-profile partnerships —
                including a sponsorship deal with <strong className="text-white">Drake</strong>,
                who reportedly wagered billions on the platform — and official partnerships with major
                sports leagues. Stake's cultural cachet, combined with its technical excellence, makes
                it the natural home for serious, long-term crypto gamblers.
              </p>
              <p>
                For high rollers, Stake's combination of{' '}
                <strong className="text-white">game variety, provable fairness,
                lightning-fast crypto payouts, and exclusive VIP host programs</strong> makes it the
                unambiguous choice. The VIP Host deal available through Hugo takes an already
                exceptional platform and makes the economics dramatically more favorable for serious
                players who know how to structure their relationship with the house.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="space-y-6">
            {[
              { icon: '🔐', title: 'Provably Fair Technology', desc: 'Every game outcome can be independently verified using blockchain cryptography. No black boxes, no manipulation — pure mathematical fairness that serious players can audit.' },
              { icon: '⚡', title: 'Instant Crypto Withdrawals', desc: 'Withdraw your winnings, lossback, and reload payments in Bitcoin, ETH, USDT and more in under 10 minutes, 24/7, with no withdrawal limits for VIP players.' },
              { icon: '🎮', title: '5,000+ Games', desc: 'From provably fair originals (Dice, Crash, Limbo) to live dealer tables and thousands of slots — the deepest game library in crypto gambling, with new additions weekly.' },
              { icon: '🛡️', title: 'Curacao Licensed', desc: 'Operating under a valid Curacao gaming licence with full player fund protection, responsible gambling tools, and regulatory compliance across supported territories.' },
            ].map((feature) => (
              <div key={feature.title} className="card flex gap-4">
                <span className="text-3xl flex-shrink-0" aria-hidden="true">{feature.icon}</span>
                <div>
                  <h3 className="font-bold text-white mb-1">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}

            {/* YouTube embed */}
            <div className="rounded-2xl overflow-hidden border border-stake-border">
              <div className="aspect-video bg-stake-card">
                <iframe
                  src="https://www.youtube.com/embed/1P3PCATq-Tg?rel=0&modestbranding=1"
                  title="Stake.com Overview — The World's Largest Crypto Casino"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="bg-stake-card p-3 text-center text-sm text-slate-500">
                Stake.com — Platform Overview
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Crypto logos */}
        <AnimatedSection>
          <h3 className="text-center text-lg font-semibold text-slate-300 mb-6">
            Supported Cryptocurrencies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {cryptos.map((crypto) => (
              <div
                key={crypto.symbol}
                className="flex items-center gap-2 bg-stake-card border border-stake-border px-4 py-2.5 rounded-xl"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                  style={{ backgroundColor: crypto.color + '30', color: crypto.color }}
                  aria-hidden="true"
                >
                  {crypto.symbol.charAt(0)}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{crypto.symbol}</div>
                  <div className="text-slate-500 text-xs">{crypto.name}</div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
