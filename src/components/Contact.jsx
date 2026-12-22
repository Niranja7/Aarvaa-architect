import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, MapPin, Mail, MessageCircle, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { contact } from '../data/contact'

const projectTypes = ['New House Construction', 'Architectural Design', 'Interior Design', 'Renovation & Remodeling', '3D Elevation & Planning']
const budgets = ['Below ₹25 Lakhs', '₹25 – 50 Lakhs', '₹50 Lakhs – 1 Crore', 'Above ₹1 Crore', 'Not sure yet']

const initial = { name: '', phone: '', email: '', type: '', location: '', budget: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  const digits = v.phone.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (!v.type) e.type = 'Please select a project type.'
  if (v.location.trim().length < 2) e.location = 'Please enter your project location.'
  if (!v.budget) e.budget = 'Please select an estimated budget.'
  if (v.message.trim().length < 10) e.message = 'Please tell us a little about your project (min. 10 characters).'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

const inputCls = (err) =>
  `w-full border bg-white px-4 py-3.5 text-base outline-none sm:text-sm transition-colors focus:border-accent ${err ? 'border-red-600' : 'border-taupe/40'}`

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    // TODO: connect to your backend / email service (e.g. Formspree, EmailJS) here.
    console.info('Enquiry submitted (demo):', values)
    setSent(true)
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setSent(false)
  }

  const a11y = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined })

  return (
    <section id="contact" className="section-pad scroll-mt-16 bg-surface">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Let's Discuss Your Project" text="Share a few details and our team will get back to you within one working day. The first consultation is free." />
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <Phone className="mt-0.5 shrink-0 text-accent" size={20} />
                <a href={contact.phoneHref} className="hover:text-espresso">{contact.phone}</a>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 shrink-0 text-accent" size={20} />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-espresso">{contact.email}</a>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-0.5 shrink-0 text-accent" size={20} />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-4">
                <MessageCircle className="mt-0.5 shrink-0 text-accent" size={20} />
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-espresso">Chat on WhatsApp</a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-espresso">Sample details — edit in src/data/contact.js</p>

            <div className="mt-10 aspect-[16/10] overflow-hidden border border-taupe/30 bg-cream">
              {contact.mapsEmbed ? (
                <iframe title="AARVAA office location" src={contact.mapsEmbed} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-espresso">
                  <MapPin size={30} className="text-accent" />
                  <p className="text-sm font-medium">Google Maps location placeholder</p>
                  <p className="px-6 text-xs">Paste your Google Maps embed URL in src/data/contact.js</p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="bg-cream p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex min-h-[460px] flex-col items-center justify-center text-center" role="status">
                  <CheckCircle2 size={56} strokeWidth={1.2} className="text-accent" />
                  <h3 className="mt-6 text-4xl">Thank you, {values.name.split(' ')[0]}!</h3>
                  <p className="mt-3 max-w-sm text-primary/70">Your enquiry has been received. Our team will contact you shortly to schedule your free consultation.</p>
                  <button type="button" onClick={reset} className="btn-primary mt-8">Send Another Enquiry</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-6 sm:grid-cols-2" aria-label="Project enquiry form">
                  <Field id="name" label="Full Name" error={errors.name}>
                    <input id="name" name="name" autoComplete="name" value={values.name} onChange={set('name')} className={inputCls(errors.name)} placeholder="Your full name" {...a11y('name')} />
                  </Field>
                  <Field id="phone" label="Phone Number" error={errors.phone}>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} className={inputCls(errors.phone)} placeholder="98765 43210" {...a11y('phone')} />
                  </Field>
                  <Field id="email" label="Email" error={errors.email}>
                    <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} className={inputCls(errors.email)} placeholder="you@example.com" {...a11y('email')} />
                  </Field>
                  <Field id="type" label="Project Type" error={errors.type}>
                    <select id="type" name="type" value={values.type} onChange={set('type')} className={inputCls(errors.type)} {...a11y('type')}>
                      <option value="">Select project type</option>
                      {projectTypes.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field id="location" label="Location" error={errors.location}>
                    <input id="location" name="location" value={values.location} onChange={set('location')} className={inputCls(errors.location)} placeholder="City, State" {...a11y('location')} />
                  </Field>
                  <Field id="budget" label="Estimated Budget" error={errors.budget}>
                    <select id="budget" name="budget" value={values.budget} onChange={set('budget')} className={inputCls(errors.budget)} {...a11y('budget')}>
                      <option value="">Select budget range</option>
                      {budgets.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id="message" label="Message" error={errors.message}>
                      <textarea id="message" name="message" rows={5} value={values.message} onChange={set('message')} className={inputCls(errors.message)} placeholder="Tell us about your plot, your ideas and your timeline" {...a11y('message')} />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} type="submit" className="btn-primary w-full !bg-primary !text-white hover:!bg-accent hover:!text-primary sm:w-auto">
                      Send Enquiry
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
