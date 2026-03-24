const items = [
  'E-Commerce',
  'Real Estate',
  'Restaurant',
  'Photography',
  'Dental & Medical',
  'Plumbing & Trades',
  'AI Automation',
  'Web Development',
  'Lead Generation',
  'Corporate',
  'AI Chatbots',
  'Workflow Automation',
]

// Single run of text — CSS animation shifts by exactly 50% for seamless loop
const singleRun = items.map((item) => item).join('   ·   ') + '   ·   '

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden border-y border-white/[0.06] py-3.5">
      {/* Outer container clips the animation */}
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: 'marquee 35s linear infinite',
          willChange: 'transform',
        }}
      >
        {/* Repeat 4× so there's always content visible at any scroll position */}
        {[0, 1, 2, 3].map((n) => (
          <span
            key={n}
            aria-hidden={n > 0}
            className="text-white/28 text-sm tracking-wider whitespace-nowrap pr-0"
            style={{ paddingRight: '0px' }}
          >
            {singleRun}
          </span>
        ))}
      </div>
    </div>
  )
}
