import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, light = false, center = false }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${light ? '!text-accent' : ''}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-4xl leading-tight sm:text-5xl ${light ? 'text-white' : 'text-primary'}`}>{title}</h2>
      {text && <p className={`mt-5 text-base leading-relaxed ${light ? 'text-white/75' : 'text-primary/70'}`}>{text}</p>}
    </Reveal>
  )
}
