import { useCallback, useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'
import { contact } from '../data/portfolio.js'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getWhatsAppUrl() {
  const text = encodeURIComponent(contact.whatsappPrefillMessage || '')
  return `https://wa.me/${contact.whatsappPhone}?text=${text}`
}

function hasFormspree() {
  return Boolean(import.meta.env.VITE_FORMSPREE_FORM_ID?.trim())
}

function hasEmailJS() {
  return Boolean(
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() &&
      import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim(),
  )
}

async function sendViaFormspree({ name, email, subject, message }) {
  const id = import.meta.env.VITE_FORMSPREE_FORM_ID.trim()
  const res = await fetch(`https://formspree.io/f/${id}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      _replyto: email,
      _subject: subject || 'Portfolio contact',
      message,
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (res.ok) return { ok: true }
  const msg = data?.error || data?.errors?.map((e) => e.message).join(' ') || 'Formspree rejected the request.'
  return { ok: false, message: msg }
}

async function sendViaEmailJS({ name, email, subject, message }) {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY.trim()
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID.trim()
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID.trim()

  const subjectLine = subject?.trim() ? subject.trim() : 'Portfolio contact'
  const time = new Date().toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

  await emailjs.send(
    serviceId,
    templateId,
    {
      /** Match EmailJS sidebar: From Name {{name}}, Reply-To {{email}}, subject "Contact Us: {{title}}" */
      name,
      email,
      title: subjectLine,
      message,
      time,
      from_name: name,
      from_email: email,
      reply_to: email,
      to_email: contact.email,
    },
    { publicKey },
  )
  return { ok: true }
}

export function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const whatsappUrl = useMemo(() => getWhatsAppUrl(), [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const validate = useCallback((v = values) => {
    const next = {}
    if (!v.name.trim()) next.name = 'Name is required.'
    if (!v.email.trim()) next.email = 'Email is required.'
    else if (!EMAIL_REGEX.test(v.email.trim())) next.email = 'Enter a valid email address.'
    if (!v.message.trim()) next.message = 'Message is required.'
    return next
  }, [values])

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (notice) setNotice(null)
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleBlur = (e) => {
    const name = e.target.name
    setTouched((prev) => ({ ...prev, [name]: true }))
    const next = validate({ ...values, [name]: e.target.value })
    if (next[name]) setErrors((prev) => ({ ...prev, [name]: next[name] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setNotice(null)

    const nextErrors = validate()
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true, subject: true })
    if (Object.keys(nextErrors).length > 0) {
      setNotice({ type: 'error', text: 'Please fix the errors below and try again.' })
      return
    }

    if (!hasFormspree() && !hasEmailJS()) {
      setNotice({
        type: 'error',
        text: 'Email delivery is not configured. Add VITE_FORMSPREE_FORM_ID or EmailJS variables in .env — see .env.example.',
      })
      return
    }

    setSubmitting(true)
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }

    try {
      let result
      if (hasFormspree()) {
        result = await sendViaFormspree(payload)
      } else {
        result = await sendViaEmailJS(payload)
      }

      if (result.ok) {
        setValues({ name: '', email: '', subject: '', message: '' })
        setErrors({})
        setTouched({})
        setNotice({ type: 'success', text: 'Message sent successfully. I will get back to you soon.' })
      } else {
        setNotice({
          type: 'error',
          text: result.message || 'Something went wrong. Please try again or use WhatsApp or email.',
        })
      }
    } catch (err) {
      console.error(err)
      setNotice({
        type: 'error',
        text:
          err?.text ||
          err?.message ||
          'Could not send the message. Check your connection or try WhatsApp / email instead.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-2xl border bg-white/90 px-4 py-3.5 text-slate-900 shadow-inner shadow-slate-900/5 transition duration-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500'
  const inputOk =
    'border-slate-200/90 hover:border-teal-300/60 focus:border-teal-500 focus:ring-teal-500/20 dark:border-slate-600 dark:hover:border-teal-500/40'
  const inputErr =
    'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/60'

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-slate-200/60 bg-gradient-to-b from-white via-slate-50/90 to-slate-100/80 px-4 py-24 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900/90 dark:to-slate-950 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact me"
          subtitle="Open to internships, collaborations, and interesting technical challenges. Send a message or reach out directly."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={100} className="lg:col-span-5">
            <div className="glass-card border-gradient-subtle flex h-full flex-col gap-8 rounded-3xl border border-slate-200/70 p-8 shadow-xl shadow-slate-900/5 dark:border-slate-700/60">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">Email</p>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-block break-all text-lg font-bold text-slate-900 transition hover:text-teal-600 dark:text-white dark:hover:text-teal-400"
                  >
                    {contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200/90 bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-700 shadow-sm transition hover:border-teal-400 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-teal-300"
                  >
                    {copiedEmail ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                  Quick contact
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#128C7E] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    WhatsApp
                  </a>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300/90 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <GithubIcon className="h-5 w-5" />
                    GitHub
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300/90 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <LinkedInIcon className="h-5 w-5" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Prefer the form? Messages go to <strong className="font-semibold text-slate-800 dark:text-slate-200">{contact.email}</strong>{' '}
                via{' '}
                <a
                  href="https://formspree.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-600 underline decoration-teal-500/40 underline-offset-2 hover:decoration-teal-500 dark:text-teal-400"
                >
                  Formspree
                </a>{' '}
                or{' '}
                <a
                  href="https://www.emailjs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-600 underline decoration-teal-500/40 underline-offset-2 hover:decoration-teal-500 dark:text-teal-400"
                >
                  EmailJS
                </a>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-7">
            <div className="border-gradient-subtle relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/95 p-6 shadow-2xl shadow-slate-900/10 dark:border-slate-700/60 dark:bg-slate-900/90 sm:p-9">
              <div className="absolute -right-20 top-0 h-40 w-40 rounded-full bg-gradient-to-br from-teal-400/15 to-transparent blur-3xl" aria-hidden />
              <h3 className="font-display relative text-xl font-extrabold text-slate-900 dark:text-white">Send a message</h3>
              <p className="relative mt-1 text-sm text-slate-500 dark:text-slate-400">Required fields are marked with *</p>

              {notice && (
                <div
                  role="alert"
                  aria-live="polite"
                  className={`relative mt-6 rounded-2xl border px-4 py-3.5 text-sm font-bold shadow-lg transition duration-300 ${
                    notice.type === 'success'
                      ? 'border-emerald-400/50 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-900 dark:border-emerald-500/40 dark:from-emerald-950/50 dark:to-teal-950/30 dark:text-emerald-100'
                      : 'border-red-400/50 bg-gradient-to-r from-red-50 to-orange-50 text-red-900 dark:border-red-500/40 dark:from-red-950/40 dark:to-orange-950/20 dark:text-red-100'
                  }`}
                >
                  {notice.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`${inputClass} ${errors.name ? inputErr : inputOk}`}
                    placeholder="Your full name"
                  />
                  {touched.name && errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`${inputClass} ${errors.email ? inputErr : inputOk}`}
                    placeholder="you@example.com"
                  />
                  {touched.email && errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Subject <span className="text-slate-400 dark:text-slate-500">(optional)</span>
                  </label>
                  <div className="mb-2.5 flex flex-wrap gap-1.5">
                    {['Internship', 'Project Inquiry', 'Collaboration', 'Say Hello'].map((chip) => {
                      const active = values.subject === chip
                      return (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => setValues((prev) => ({ ...prev, subject: chip }))}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                            active
                              ? 'border-teal-500 bg-teal-500/15 text-teal-800 dark:text-teal-300'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400/60 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                          }`}
                        >
                          {chip}
                        </button>
                      )
                    })}
                  </div>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={handleChange}
                    className={`${inputClass} ${inputOk}`}
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      {values.message.length} chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${inputClass} min-h-[120px] resize-y ${errors.message ? inputErr : inputOk}`}
                    placeholder="Tell me about your project, role, or question…"
                  />
                  {touched.message && errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary-glow w-full rounded-2xl py-4 text-sm font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 disabled:pointer-events-none disabled:opacity-60 sm:w-auto sm:px-12"
                >
                  {submitting ? 'Sending…' : 'Send message'}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function GithubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function LinkedInIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}
