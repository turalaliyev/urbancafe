import { useState } from 'react';
import { IMG, brand, locations } from '../data/siteData.js';
import PageHero from '../components/ui/PageHero.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function Contact() {
  const [sent, setSent] = useState(false);

  // No backend yet. The form only shows a confirmation until Supabase is connected.
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact"
        script="we read every message"
        image={IMG.terrace}
        alt="Urban Café terrace"
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <SectionHeading title="Call or visit" />
            <ul className="contact-list">
              {locations.map((l) => (
                <li key={l.id}>
                  <strong>{l.name}</strong>
                  <a href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.displayPhone}</a>
                  <span className="muted">{l.address}</span>
                </li>
              ))}
              <li>
                <strong>Hours</strong>
                <span>{brand.hours}, every day</span>
              </li>
              <li>
                <strong>Instagram</strong>
                <a href={brand.instagram} target="_blank" rel="noreferrer">{brand.handle}</a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <SectionHeading title="Send a message" script="for events, catering and feedback" />
            {sent ? (
              <p className="lead">Thanks — your message is noted. We'll get back to you soon.</p>
            ) : (
              <form className="form" onSubmit={onSubmit}>
                <label>
                  Name
                  <input required name="name" type="text" placeholder="Your name" />
                </label>
                <label>
                  Phone or email
                  <input required name="contact" type="text" placeholder="How can we reach you?" />
                </label>
                <label>
                  Message
                  <textarea required name="message" rows={5} placeholder="Tell us what you need" />
                </label>
                <button className="btn" type="submit">Send</button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
