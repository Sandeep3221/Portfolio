'use client'

import { useRef, useState } from 'react'
import Glass from './Glass'

const loadEmail = () => import('@emailjs/browser')

export default function ContactForm() {
  const form = useRef(null)
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  const sendEmail = async (e) => {
    e.preventDefault()
    if (sending) return
    setStatus('sending')
    try {
      const { default: emailjs } = await loadEmail()
      await emailjs.sendForm('service_7apuzc8', 'template_nniimfx', form.current, 'Js6e5NR8W77Kdf_Nb')
      form.current.reset()
      setStatus('success')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <Glass className="form-pane">
      <form ref={form} className="form" onSubmit={sendEmail} onFocus={() => loadEmail().catch(() => {})}>
        <h3>Send me a message</h3>
        <label>
          <span>Your name</span>
          <input type="text" name="from_name" required autoComplete="name" readOnly={sending} />
        </label>
        <label>
          <span>Your email</span>
          <input
            type="email"
            name="from_email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="your.email@example.com"
            readOnly={sending}
          />
        </label>
        <label>
          <span>Your message</span>
          <textarea name="message" required rows={5} placeholder="Tell me about your project or just say hello!" readOnly={sending} />
        </label>
        <button type="submit" className="button button-light" disabled={sending}>
          {sending ? 'Sending Message...' : 'Send Message'}
        </button>
        <p className="form-status" role="status" data-status={status}>
          {status === 'success' && "Message sent successfully! I'll get back to you soon."}
          {status === 'error' && 'Something went wrong. Please try again later.'}
        </p>
      </form>
    </Glass>
  )
}
