/** Single source of truth: visible FAQ + JSON-LD must match. */
export const faqs = [
  {
    q: 'What is a Stake VIP Host?',
    a: `A Stake VIP Host is a dedicated person assigned to personally manage your experience on Stake.com. Your host monitors your gameplay activity, sets up custom reloads based on your sessions, sends you lossback payments on your net losses, and proactively ensures you never miss a bonus or promotion you are entitled to. Think of it as a private concierge for your Stake account — someone who is accountable for your satisfaction and available to resolve any issue directly with the Stake VIP team. This level of service is normally reserved for players who have reached Platinum 4 rank or above, but through Hugo it can be activated immediately for qualifying profiles.`,
  },
  {
    q: 'What does a VIP Host actually do for me?',
    a: `Your VIP Host performs several key functions. First, they track your weekly and monthly gameplay and configure reloads — bonus funds credited to your account based on your deposit and wager volume. Second, they calculate and distribute your lossback: a percentage of your net losses returned to your account in crypto each week. Third, they act as a proactive account manager, reminding you of or sending bonuses (weekly, monthly, level-up rewards) that you may have forgotten to claim. Finally, they serve as your direct escalation point for any support issue — withdrawals, game disputes, limit increases — bypassing the standard support queue entirely.`,
  },
  {
    q: 'How does the lossback work with a VIP Host?',
    a: `Lossback is calculated on your Net Gaming Revenue (NGR): the total you deposited minus the total you withdrew over a given period. If you deposit $2,000 and lose it all, your NGR is $2,000 and your lossback applies to that amount. If in the next session you win $1,000, your NGR drops back to $1,000 — and no lossback is available until your losses exceed your previous high-water mark. Lossback only applies to new net losses, never to amounts you have already recovered. The percentage ranges from 5% for entry-level profiles up to 20% for players depositing $50,000 or more per month. Your host sets the exact rate in agreement with you when your deal is configured.`,
  },
  {
    q: 'Who qualifies for a Stake VIP Host through Hugo?',
    a: `To qualify for a dedicated VIP Host through Hugo, you need to be a genuine, active player on Stake.com with a meaningful deposit history. The host service is not offered to casual or occasional players — it is specifically designed for serious players who play regularly and at meaningful stakes. Entry-level access starts from players depositing approximately $1,000 or more per month. The higher your monthly deposit volume, the higher your lossback rate: players depositing $50,000+ per month are eligible for up to 20% lossback. Hugo will assess your profile during the onboarding conversation and configure the deal structure accordingly. There is no rigid minimum — quality and consistency of play matter more than a single threshold.`,
  },
  {
    q: 'Normally, what rank do you need to get a VIP Host on Stake?',
    a: `Through Stake's standard progression system, a personal VIP Host is typically assigned when a player reaches Platinum 4 rank. This requires sustained, high-volume wagering over an extended period — often months of consistent play at significant stakes. The standard path also offers no guarantee of a lossback deal, and even Platinum 4 players may only receive modest bonuses without a negotiated lossback structure. Hugo's service bypasses this progression entirely: by leveraging his direct relationship with Stake's VIP operations team as an authorized campaign manager, he can activate a host arrangement and configure your lossback deal immediately, regardless of your current rank.`,
  },
  {
    q: 'What are reloads and how does my host set them up?',
    a: `Reloads are bonus funds added to your Stake account to reload your balance after losing sessions, encouraging continued play and rewarding your loyalty. Unlike standard promotional bonuses with heavy wagering requirements, the reloads configured by your VIP Host are tailored to your profile and negotiated directly with Stake's VIP team. Your host monitors your session activity and either automatically triggers reloads at agreed intervals — for example, after a session where you lose above a certain threshold — or you can request one directly via Telegram when your balance drops. The reload amounts and frequency are proportional to your deposit volume and overall activity. High-volume players can receive daily or weekly reloads as part of their standard arrangement.`,
  },
  {
    q: 'Will my host remind me about unclaimed bonuses?',
    a: `Yes — this is one of the most underrated benefits of having a dedicated VIP Host. Stake.com offers numerous recurring bonuses: weekly rakeback, monthly bonuses, level-up rewards, daily race prizes, and more. Many players, especially those playing at high volume, forget to manually claim these or miss the collection window. Your host proactively monitors your account and sends you a message when a bonus is available and unclaimed, or in some cases can trigger the claim on your behalf. Over the course of a month, the total value of these recovered bonuses can be substantial — players who previously left hundreds or thousands of dollars in unclaimed bonuses on the table now receive them automatically.`,
  },
  {
    q: 'How quickly can I get a VIP Host activated?',
    a: `Onboarding is fast. Once you contact Hugo via Telegram at @hugo_lossback_bot and have a brief conversation about your playing volume and history, Hugo can assess your profile and configure the deal with Stake's VIP team. The typical activation timeline is 24 to 48 hours. You do not need to provide KYC documents — basic screenshots of your Stake statistics page are sufficient for verification. Once the deal is active, your host arrangement is confirmed and lossback begins accruing from the next full weekly period.`,
  },
  {
    q: 'Is the VIP Host service confidential?',
    a: `Entirely. Hugo operates with strict professional discretion. Your deal structure, deposit volumes, lossback rates, and playing history are never shared with third parties. All communication takes place through Telegram, which offers end-to-end encrypted messaging. Hugo's business model depends on long-term trust with his clients — confidentiality is not just a courtesy but a professional requirement. If you have specific confidentiality concerns, you are welcome to discuss them during the initial onboarding conversation.`,
  },
  {
    q: 'What cryptocurrencies are supported for lossback and withdrawals?',
    a: `Stake.com supports a comprehensive range of cryptocurrencies for both deposits and withdrawals, and lossback payments are credited in your account currency of choice. Supported coins include Bitcoin (BTC), Ethereum (ETH), Tether (USDT), Litecoin (LTC), Ripple (XRP), Dogecoin (DOGE), Tron (TRX), Solana (SOL), and several others. Withdrawals are processed rapidly — typically within 10 minutes for most coins — with no withdrawal limits for VIP players under Hugo's deal structure. There are no fiat currency conversion steps, keeping the process clean, fast, and private.`,
  },
]

export type FaqItem = { q: string; a: string }
