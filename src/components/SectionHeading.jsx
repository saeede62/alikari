import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'start',
  tone = 'light',
  action,
  className = '',
}) {
  const isCenter = align === 'center'
  const dark = tone === 'dark'
  return (
    <div
      className={`flex flex-col gap-6 ${
        isCenter ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <Reveal className={`max-w-2xl ${isCenter ? 'mx-auto' : ''}`}>
        {eyebrow && (
          <span className={`eyebrow ${dark ? 'text-copper-light' : ''}`}>
            <span className="eyebrow-line" />
            {eyebrow}
          </span>
        )}
        <h2
          className={`mt-5 text-[clamp(2rem,4vw,3.4rem)] font-medium ${
            dark ? 'text-ivory' : 'text-charcoal'
          }`}
        >
          {title}
        </h2>
        {text && (
          <p className={`mt-5 max-w-xl text-[1.02rem] ${dark ? 'text-ivory/65' : 'text-charcoal/65'}`}>
            {text}
          </p>
        )}
      </Reveal>
      {action && <Reveal delay={120} className="shrink-0">{action}</Reveal>}
    </div>
  )
}
