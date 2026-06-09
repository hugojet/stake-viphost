import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from 'recharts'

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

// Annual lossback recovered per tier at a $10,000/month deposit with 3% house edge
const tierLossbackData = [
  { name: 'No Host', annual: 0, fill: '#4a5568' },
  { name: 'Entry (7%)', annual: Math.round(10000 * 0.03 * 0.07 * 12), fill: '#718096' },
  { name: 'High Roller (12%)', annual: Math.round(10000 * 0.03 * 0.12 * 12), fill: '#48bb78' },
  { name: 'Whale (20%)', annual: Math.round(10000 * 0.03 * 0.20 * 12), fill: '#00e676' },
]

// Cumulative lossback + reload value over 12 months at different deposit levels
function buildCumulativeData() {
  const months = Array.from({ length: 12 }, (_, i) => i + 1)
  return months.map(m => ({
    month: `Month ${m}`,
    'No Host ($10k/mo)': 0,
    'Entry Host ($5k/mo)': Math.round(5000 * 0.03 * 0.07 * m + 5000 * 0.025 * m),
    'High Roller ($20k/mo)': Math.round(20000 * 0.03 * 0.12 * m + 20000 * 0.04 * m),
    'Whale ($80k/mo)': Math.round(80000 * 0.03 * 0.20 * m + 80000 * 0.06 * m),
  }))
}

const lineData = buildCumulativeData()

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-stake-card border border-stake-border rounded-xl p-4 shadow-card text-sm">
        <p className="text-white font-bold mb-2">{label}</p>
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-slate-400">{entry.name}:</span>
            <span className="text-white font-semibold">
              ${entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

const BarTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-stake-card border border-stake-border rounded-xl p-4 shadow-card text-sm">
        <p className="text-white font-bold mb-1">{label}</p>
        <p className="text-stake-green font-semibold">${payload[0].value.toLocaleString()} annual lossback</p>
        <p className="text-slate-400 text-xs mt-1">Based on $10k/mo deposit, 3% edge</p>
      </div>
    )
  }
  return null
}

export default function Charts() {
  return (
    <section id="the-math" className="py-24 bg-stake-dark">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Data & Math</span>
            <h2 className="section-heading mt-2">
              The Numbers Behind Your VIP Host —{' '}
              <span className="text-gradient">Why It Changes Everything</span>
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Visualizing the long-term financial impact of having a dedicated VIP Host versus
              playing without one — across different deposit levels and host tiers.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Bar chart */}
          <AnimatedSection>
            <div className="card h-full">
              <h3 className="text-xl font-bold text-white mb-2">
                Annual Lossback by Host Tier
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Based on $10,000/month deposits at 3% house edge. Higher tiers recover exponentially more.
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tierLossbackData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#243447" />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `$${v}`} />
                    <Tooltip content={<BarTooltip />} />
                    <Bar dataKey="annual" radius={[6, 6, 0, 0]}>
                      {tierLossbackData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </AnimatedSection>

          {/* Line chart */}
          <AnimatedSection delay={0.15}>
            <div className="card h-full">
              <h3 className="text-xl font-bold text-white mb-2">
                Cumulative Host Value Over 12 Months
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Total lossback + estimated reloads across host tiers and deposit levels.
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#243447" />
                    <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10 }} interval={2} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '11px' }} />
                    <Line type="monotone" dataKey="No Host ($10k/mo)" stroke="#4a5568" strokeWidth={2} dot={false} strokeDasharray="5 3" />
                    <Line type="monotone" dataKey="Entry Host ($5k/mo)" stroke="#718096" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="High Roller ($20k/mo)" stroke="#48bb78" strokeWidth={2.5} dot={false} />
                    <Line type="monotone" dataKey="Whale ($80k/mo)" stroke="#00e676" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Math explanation */}
        <AnimatedSection>
          <div className="card max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-4">
              Why a VIP Host Beats Playing Alone — The Mathematical Case
            </h3>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                Consider two players on Stake.com, each depositing $10,000 per month with an
                average 3% house edge. Player A has no VIP Host. Player B has a High Roller host
                arrangement through Hugo with 12% lossback and modest reload bonuses.
              </p>
              <p>
                Player A's expected monthly loss is $300 (3% of $10,000). Over 12 months,
                they lose a total of $3,600 to the house — with nothing returned, no reloads,
                and no bonus management. Every dollar lost is gone permanently.
              </p>
              <p>
                Player B loses the same $300 per month in expected value — but receives{' '}
                <strong className="text-white">$36 per month in lossback</strong> (12% of $300)
                plus approximately $400 in monthly reload bonuses calibrated to their activity.
                That's <strong className="text-stake-green">roughly $436 per month returned</strong> —
                or over <strong className="text-stake-green">$5,200 per year</strong> — on a
                $10,000 monthly deposit profile.
              </p>
              <p>
                At the Whale tier with a $80,000/month deposit and 20% lossback, the math is
                even more compelling. Expected losses of $2,400/month generate{' '}
                <strong className="text-white">$480 in monthly lossback</strong> plus substantial
                reload funds — turning the economics of high-stakes gambling into something
                fundamentally more sustainable. This is why serious, informed players at major
                crypto casinos never play significant volume without a host and lossback structure
                in place.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
