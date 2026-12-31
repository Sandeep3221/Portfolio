import { contact, links, profile } from '../data/portfolio'
import ContactForm from './ContactForm'
import { Social } from './Hero'

export default function Contact() {
  return (
    <section id="contact" className="contact wrap">
      <div className="contact-intro">
        <h2>{contact.title}</h2>
        <p className="lead">{contact.text}</p>
        <dl>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${links.email}`}>{links.email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={links.phone.href}>{links.phone.label}</a>
            </dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>
              <a href={links.map} target="_blank" rel="noopener noreferrer">{profile.location}</a>
            </dd>
          </div>
        </dl>
        <Social />
      </div>
      <ContactForm />
    </section>
  )
}
