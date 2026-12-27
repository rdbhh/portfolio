import { useState } from 'react'
import { FaWhatsapp, FaInstagram, FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiOutlineEnvelope, HiCheck } from 'react-icons/hi2'
import { profile } from '../data/profile'
import Lettering from './Lettering'

const channels = [
  { key: 'email', icon: HiOutlineEnvelope, label: 'Email', value: profile.links.email, href: `mailto:${profile.links.email}` },
  { key: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', value: 'rbouich', href: profile.links.linkedin },
  { key: 'github', icon: FaGithub, label: 'GitHub', value: 'rdbhh', href: profile.links.github },
  { key: 'whatsapp', icon: FaWhatsapp, label: 'WhatsApp', value: 'Send a message', href: profile.links.whatsapp },
  { key: 'instagram', icon: FaInstagram, label: 'Instagram', value: '@rdbh._', href: profile.links.instagram },
].filter((c) => c.href)

const field =
  'w-full rounded-2xl border border-line bg-ink px-3.5 py-2.5 text-[15px] text-page placeholder-[#aeacb8] outline-none [color-scheme:dark] transition-shadow duration-150 focus:ring-2 focus:ring-page disabled:opacity-60'

const empty = { name: '', email: '', message: '', _gotcha: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  // idle | sending | success | error
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`
  }

  const submit = async (e) => {
    e.preventDefault()
    if (form._gotcha) return // a bot filled the hidden field

    // No Formspree ID yet: open the visitor's mail app instead.
    if (!profile.formspreeId) return mailtoFallback()

    setStatus('sending')
    setError('')
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.errors?.map((x) => x.message).join(', ') || 'Something went wrong.')
      }
      setForm(empty)
      setStatus('success')
    } catch (err) {
      setError(err.message === 'Failed to fetch' ? 'Network error. Check your connection and try again.' : err.message)
      setStatus('error')
    }
  }

  const sending = status === 'sending'

  return (
    <section id="contact" className="section">
      <h2 className="section-title reveal">
        <Lettering code text="Contact" />
      </h2>
      <p className="section-sub reveal">Let&apos;s work together</p>
      <p className="section-lead reveal">
        I&apos;m open to junior developer roles and happy to talk about a project. Send a message and I&apos;ll reply by email.
      </p>

      <div className="mt-10 grid gap-2 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <form onSubmit={submit} className="panel bowl-l on-rose spot reveal p-6 md:p-10">
          {status === 'success' ? (
            <div role="status" className="flex flex-col items-start gap-3 py-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-xl text-accent">
                <HiCheck aria-hidden />
              </span>
              <p className="text-lg font-medium">Message sent</p>
              <p className="text-ink2">Thanks for reaching out. I&apos;ll reply as soon as I can.</p>
              <button type="button" className="btn-ghost btn-sm mt-2" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">
                    Name
                  </label>
                  <input id="name" required disabled={sending} className={field} placeholder="Your name" value={form.name} onChange={set('name')} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    disabled={sending}
                    className={field}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={set('email')}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows="5"
                  disabled={sending}
                  className={field}
                  placeholder="The role, the team, or the project"
                  value={form.message}
                  onChange={set('message')}
                />
              </div>

              {/* Honeypot: hidden from people, bots fill it in. */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                value={form._gotcha}
                onChange={set('_gotcha')}
              />

              {status === 'error' && (
                <p role="alert" className="rounded-lg border border-[#7f1d1d]/40 bg-page px-3.5 py-2.5 text-sm text-[#7f1d1d]">
                  {error} You can also email me at {profile.links.email}.
                </p>
              )}

              <button type="submit" disabled={sending} className="btn-primary w-full bg-page text-accent hover:bg-accent hover:text-page disabled:cursor-wait disabled:opacity-70 sm:w-auto">
                {sending ? 'Sending' : 'Send message'}
              </button>
            </div>
          )}
        </form>

        <ul className="rows panel bowl-r on-rose reveal flex flex-col divide-y divide-line overflow-hidden">
          {channels.map(({ key, icon: Icon, label, value, href }, i) => (
            <li key={key} className="flex-1" style={{ '--i': i }}>
              <a
                href={href}
                target={key === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="grid h-full grid-cols-[18px_66px_minmax(0,1fr)] items-center gap-3 px-5 py-5 transition-colors duration-150 hover:bg-raised sm:grid-cols-[20px_88px_minmax(0,1fr)] sm:px-6 md:px-8"
              >
                <Icon className="text-lg text-muted" aria-hidden />
                <span className="text-sm text-ink2">{label}</span>
                <span className="truncate text-sm font-medium">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
