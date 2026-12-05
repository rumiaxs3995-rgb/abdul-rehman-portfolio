import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_CONTENT, PROFILE } from '../../data/portfolioData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  reducedMotion: boolean;
}

export const Contact: React.FC<ContactProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dispatchPrepared, setDispatchPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-watermark', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from(['.contact-node-card', '.contact-form-card'], {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const buildFormattedBody = () =>
    `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`;

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${fullName.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(buildFormattedBody())}`;

  const whatsappPrefillHref = `${PROFILE.contact.whatsappUrl}?text=${encodeURIComponent(
    `Hello Abdul Rehman,\n\nName: ${fullName.trim() || 'Visitor'}\nSubject: ${
      subject.trim() || 'Portfolio Inquiry'
    }\n${message.trim()}`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg('Please complete Full Name, Email Address, Subject, and Message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setDispatchPrepared(true);
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.contact.email}\nSubject: ${subject.trim()}\n\n${buildFormattedBody()}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="contact-section" aria-label="Contact">
      <div className="contact-watermark" aria-hidden="true">
        {CONTACT_CONTENT.watermark}
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          {/* Left Studio Dispatch Card matching frame_044 */}
          <div className="contact-node-wrap">
            <div className="contact-node-glow" aria-hidden="true" />
            <div className="studio-card contact-node-card">
              <div className="contact-node-top">
                <span className="contact-node-badge">{CONTACT_CONTENT.badge}</span>
                <span className="contact-live-dot" title="Open to Collaboration" />
              </div>

              <h2 className="section-heading contact-heading">{CONTACT_CONTENT.heading}</h2>
              <p className="contact-desc">{CONTACT_CONTENT.description}</p>

              {/* Live JSON Payload Preview matching reference frame_044 */}
              <div className="contact-payload-box" aria-label="Live message payload preview">
                <div className="contact-payload-header">// payload_preview.json</div>
                <pre className="contact-payload-pre">
                  <code>
                    {`sender:  "${fullName.trim() || '[Awaiting Name]'}"\nemail:   "${
                      email.trim() || '[Awaiting Email]'
                    }"\nsubject: "${subject.trim() || '[Awaiting Subject]'}"\nmessage: "${
                      message.trim()
                        ? message.trim().slice(0, 68) + (message.trim().length > 68 ? '...' : '')
                        : '[Awaiting Message]'
                    }"`}
                  </code>
                </pre>
              </div>

              {/* Direct Functional Contact Links */}
              <div className="contact-channels">
                <a href={`mailto:${PROFILE.contact.email}`} className="contact-channel-item">
                  <Mail size={15} />
                  <span>{PROFILE.contact.email}</span>
                </a>
                <a href={PROFILE.contact.phoneHref} className="contact-channel-item">
                  <Phone size={15} />
                  <span>{PROFILE.contact.phoneDisplay}</span>
                </a>
                <a
                  href={PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item"
                >
                  <MessageCircle size={15} />
                  <span>{PROFILE.contact.whatsappLabel}</span>
                </a>
                <a
                  href={PROFILE.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item"
                >
                  <Instagram size={15} />
                  <span>{PROFILE.contact.instagramLabel}</span>
                </a>
                <div className="contact-channel-item is-static">
                  <MapPin size={15} />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <form
            className="studio-card contact-form-card"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Send a message to Abdul Rehman"
          >
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name" className="contact-label">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact-input"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email" className="contact-label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject" className="contact-label">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                className="contact-input"
                placeholder="Collaboration, Python project, or inquiry"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message" className="contact-label">
                Message
              </label>
              <textarea
                id="contact-message"
                className="contact-textarea"
                rows={5}
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {errorMsg && (
              <div className="contact-alert is-error" role="alert">
                {errorMsg}
              </div>
            )}

            {dispatchPrepared && (
              <div className="contact-alert is-info" role="status">
                <p>
                  Email draft prepared for <strong>{PROFILE.contact.email}</strong> via your
                  device&apos;s mail client (static portfolio — no automated mail server is
                  configured).
                </p>
                <div className="contact-fallback-actions">
                  <button
                    type="button"
                    className="contact-fallback-btn"
                    onClick={handleCopy}
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied Draft' : 'Copy Message'}</span>
                  </button>
                  <a
                    href={whatsappPrefillHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-fallback-btn"
                  >
                    <MessageCircle size={13} />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            <div className="contact-form-footer">
              <p className="contact-fallback-note">{CONTACT_CONTENT.fallbackNotice}</p>
              <button type="submit" className="contact-submit-btn">
                <span>Send Message</span>
                <Send size={14} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
