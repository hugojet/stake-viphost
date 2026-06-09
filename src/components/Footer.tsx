const TELEGRAM_URL = 'https://t.me/hugo_lossback_bot'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#what-is-vip-host', label: 'What Is a VIP Host' },
  { href: '#about-stake', label: 'About Stake' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#calculator', label: 'Calculator' },
  { href: '#faq', label: 'FAQ' },
  { href: TELEGRAM_URL, label: 'Contact', external: true },
]

const cryptos = ['BTC', 'ETH', 'USDT', 'LTC', 'XRP', 'DOGE', 'TRX', 'SOL']

export default function Footer() {
  return (
    <footer className="bg-stake-darker border-t border-stake-border" role="contentinfo">
      <div className="section-container py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-stake-green/20 border border-stake-green/30 flex items-center justify-center">
                <span className="text-stake-green font-black text-xs" aria-hidden="true">VH</span>
              </div>
              <span className="text-white font-black text-lg">stake-viphost.com</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              Exclusive dedicated VIP Host access for serious Stake.com players. Lossback up to 20%,
              custom reloads, proactive bonus management — available now, no Platinum 4 required.
            </p>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-stake-green text-sm hover:text-stake-green-light transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
              </svg>
              @hugo_lossback_bot
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-slate-500 hover:text-stake-green text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Supported crypto */}
          <div>
            <h3 className="text-white font-semibold mb-4">Supported Crypto</h3>
            <div className="flex flex-wrap gap-2">
              {cryptos.map(c => (
                <span key={c} className="bg-stake-card border border-stake-border px-2 py-1 rounded text-xs text-slate-400">
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <span className="green-badge text-xs">Curacao Licensed</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-stake-border pt-8">
          <p className="text-xs text-slate-600 leading-relaxed max-w-4xl mx-auto text-center">
            <strong className="text-slate-500">Legal Disclaimer:</strong> This website (stake-viphost.com)
            is operated independently and is not affiliated with, endorsed by, or an official
            representative of Stake.com or Medium Rare N.V. This site facilitates introductions to
            an independent Stake campaign manager who can arrange VIP Host services for qualifying players.
            Gambling involves financial risk and is not suitable for everyone. You must be 18 years
            of age or older to gamble. Please gamble responsibly. If you have a gambling problem,
            seek help from organizations such as GamCare (gamcare.org.uk) or Gambling Therapy
            (gamblingtherapy.org). We do not accept liability for losses incurred through gambling activity.
          </p>
          <p className="text-xs text-slate-700 text-center mt-4">
            © {new Date().getFullYear()} stake-viphost.com · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
