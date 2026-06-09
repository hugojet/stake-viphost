import { useState, useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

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

const testimonials = [
  {
    quote: `I had no idea what a VIP Host was before Hugo reached out. Within 48 hours he had the arrangement set up — and the first week my host sent me a reload I hadn't even asked for after a rough session. It felt like having a personal relationship with the casino for the first time. The lossback alone has already recovered a significant chunk of my losses.`,
    username: 'M.R.',
    location: 'France',
    flag: '🇫🇷',
    tier: 'High Roller',
    stars: 5,
  },
  {
    quote: `What sealed it for me was when my host messaged me on a Monday saying I had an unclaimed monthly bonus expiring that day. I had completely forgotten about it — that was $400 I would have just lost. Hugo's system saved me money I didn't even know I had. Plus the weekly lossback adds up to a real number over time.`,
    username: 'K.O.',
    location: 'Netherlands',
    flag: '🇳🇱',
    tier: 'Entry Host',
    stars: 5,
  },
  {
    quote: `I deposit around $30,000 per month on Stake and was previously getting nothing back beyond the standard weekly rakeback. Since getting a VIP Host through Hugo I'm receiving 12% lossback plus reloads, and I have someone I can message directly when I have an issue. The difference in how the casino treats you is night and day.`,
    username: 'T.B.',
    location: 'UAE',
    flag: '🇦🇪',
    tier: 'High Roller',
    stars: 5,
  },
  {
    quote: `As a Whale-tier player depositing serious money every month, the host arrangement Hugo configured is genuinely exceptional. The 20% lossback on my net losses translates to a meaningful sum each week — and the reload bonuses after bad sessions help me stay in the game without constantly redepositing. Hugo himself is professional, discreet, and responsive at all times.`,
    username: 'A.S.',
    location: 'Singapore',
    flag: '🇸🇬',
    tier: 'Whale',
    stars: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-stake-green' : 'text-slate-600'}`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <section id="testimonials" className="py-24 bg-stake-darker">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Real Results</span>
            <h2 className="section-heading mt-2">
              What <span className="text-gradient">VIP Host Clients</span> Say
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Real feedback from real players who now have a dedicated VIP Host through Hugo.
            </p>
          </div>
        </AnimatedSection>

        {/* Featured testimonial carousel */}
        <AnimatedSection className="max-w-3xl mx-auto mb-12">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="card border-2 border-stake-border p-8"
              >
                <div className="text-6xl text-stake-green/20 font-serif leading-none mb-2" aria-hidden="true">"</div>
                <blockquote className="text-slate-300 text-lg leading-relaxed mb-6">
                  {testimonials[active].quote}
                </blockquote>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-stake-green/10 border border-stake-green/30 flex items-center justify-center text-2xl" aria-hidden="true">
                      {testimonials[active].flag}
                    </div>
                    <div>
                      <div className="text-white font-bold">{testimonials[active].username}</div>
                      <div className="text-slate-500 text-sm">{testimonials[active].location}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <StarRating count={testimonials[active].stars} />
                    <span className="green-badge text-xs mt-2 inline-block">{testimonials[active].tier}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation dots */}
            <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActive(i)
                    if (intervalRef.current) clearInterval(intervalRef.current)
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === active ? 'bg-stake-green w-6' : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Grid of all testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`card text-left transition-all duration-300 cursor-pointer ${
                i === active
                  ? 'border-stake-green/60 shadow-green-glow-sm'
                  : 'hover:border-stake-border/80'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl" aria-hidden="true">{t.flag}</span>
                <div>
                  <div className="text-white font-semibold text-sm">{t.username}</div>
                  <div className="text-slate-500 text-xs">{t.location}</div>
                </div>
              </div>
              <StarRating count={t.stars} />
              <p className="text-slate-400 text-xs mt-3 leading-relaxed line-clamp-3">
                {t.quote}
              </p>
              <span className="green-badge text-xs mt-3 inline-block">{t.tier}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
