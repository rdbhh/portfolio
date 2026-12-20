import { useState } from 'react'
import { FaEnvelope, FaWhatsapp, FaInstagram, FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/profile'

const channels = [
  { key: 'email', icon: FaEnvelope, label: 'Email', value: profile.links.email, href: `mailto:${profile.links.email}` },
  { key: 'whatsapp', icon: FaWhatsapp, label: 'WhatsApp', value: 'Message me', href: profile.links.whatsapp },
  { key: 'instagram', icon: FaInstagram, label: 'Instagram', value: '@rdbh._', href: profile.links.instagram },
  { key: 'github', icon: FaGithub, label: 'GitHub', value: 'My code', href: profile.links.github },
  { key: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', value: 'Connect', href: profile.links.linkedin },
].filter((c) => c.href)

const field =
  'w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-accent disabled:opacity-60'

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
      <p className="section-eyebrow reveal">Get in touch</p>
      <h2 className="section-title reveal">Let&apos;s work together</h2>
      <p className="reveal mt-4 max-w-2xl text-slate-400">
        I&apos;m looking for an internship and happy to talk about a project or an opportunity. Send me a message and
        I&apos;ll get back to you.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <form onSubmit={submit} className="panel reveal space-y-4 p-6">
          {status === 'success' ? (
            <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-2xl text-emerald-400">
                ✓
              </span>
              <p className="text-lg font-semibold text-white">Message sent</p>
              <p className="text-sm text-slate-400">Thanks for reaching out. I&apos;ll reply as soon as I can.</p>
              <button type="button" className="btn-ghost mt-2 !py-2" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <>
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Name
                </label>
                <input
                  id="name"
                  required
                  disabled={sending}
                  className={field}
                  placeholder="Your name"
                  value={form.name}
                  onChange={set('name')}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  disabled={sending}
                  className={field}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={set('email')}
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows="5"
                  disabled={sending}
                  className={field}
                  placeholder="Tell me about your project..."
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
                <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                  {error} You can also email me at {profile.links.email}.
                </p>
              )}

              <button type="submit" disabled={sending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70">
                {sending ? 'Sending...' : 'Send message'}
              </button>
            </>
          )}
        </form>

        <ul className="reveal grid content-start gap-4">
          {channels.map(({ key, icon: Icon, label, value, href }) => (
            <li key={key}>
              <a
                href={href}
                target={key === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="panel flex items-center gap-4 p-5 hover:-translate-y-0.5 hover:border-accent"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-xl text-accent">
                  <Icon />
                </span>
                <span>
                  <span className="block text-sm text-slate-400">{label}</span>
                  <span className="block font-semibold text-white">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
