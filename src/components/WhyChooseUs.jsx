import { ShieldCheck, IndianRupee, Users, Landmark, CalendarCheck, Headset } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Img from './Img'
import { images } from '../data/images'

const reasons = [
  { icon: ShieldCheck, title: 'Quality Construction', text: 'Branded materials and strict site checks at every stage.' },
  { icon: IndianRupee, title: 'Transparent Pricing', text: 'Clear estimates with no hidden charges or surprise costs.' },
  { icon: Users, title: 'Experienced Team', text: 'Architects, engineers and site supervisors with years of hands-on work.' },
  { icon: Landmark, title: 'Modern Architecture', text: 'Contemporary designs that respect Indian climate and lifestyle.' },
  { icon: CalendarCheck, title: 'On-Time Delivery', text: 'A fixed schedule with regular progress updates to you.' },
  { icon: Headset, title: 'Customer Support', text: 'A dedicated point of contact, even after handover.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-primary text-white">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            light
            eyebrow="Why AARVAA"
            title="The Difference Is in Every Detail"
            text="Building a home is a big decision. Here is why families trust us with theirs."
          />
          <Reveal delay={0.1} className="mt-12 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden">
              <Img src={images.why} alt="Refined modern home interior" className="h-full w-full object-cover" />
            </div>
            <div className="mt-10 aspect-[3/4] overflow-hidden">
              <Img src={images.whySmall} alt="Bright architectural living space" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>

        <ul className="grid content-start gap-x-10 gap-y-10 sm:grid-cols-2">
          {reasons.map((r, i) => {
            const Icon = r.icon
            return (
              <Reveal as="li" key={r.title} delay={0.06 * i} className="border-t border-white/15 pt-6">
                <Icon size={30} strokeWidth={1.3} className="text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-2xl">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{r.text}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
