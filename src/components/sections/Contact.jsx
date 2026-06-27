import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2, Loader2 } from 'lucide-react';
import contact from '../../data/contact.json';

// ── Optional: paste a free key from https://web3forms.com to deliver ──
// ── inquiries straight to your inbox. Leave empty to use the mailto  ──
// ── fallback (opens the visitor's email app, pre-filled).            ──
const WEB3FORMS_ACCESS_KEY = '';

const PROJECT_TYPES = [
  'AI System / Agent',
  'Full-Stack Platform',
  'Automation / Trading Bot',
  'Data / Infrastructure',
  'Something else',
];

const BUDGET_RANGES = [
  'Under $5k',
  '$5k – $15k',
  '$15k – $50k',
  '$50k+',
  "Let's discuss",
];

const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="contact-icon"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = () => {
  const {
    email = 'shubhammandal00e@gmail.com',
    phone = '+91 9301782499',
    linkedin = 'https://linkedin.com/in/shubh2023az',
  } = contact || {};

  const linkedinHandle = (() => {
    const match = linkedin.match(/linkedin\.com\/(in\/[^/]+)/);
    return match ? match[1] : 'LinkedIn';
  })();

  const telHref = `tel:${phone.replace(/\s/g, '')}`;

  // ── Form state ──
  const [form, setForm] = useState({
    name: '', email: '', projectType: '', budget: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const setField = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'That email looks off.';
    if (!form.message.trim()) next.message = 'Tell me a little about the project.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitViaMailto = () => {
    const subject = `Project inquiry — ${form.projectType || 'General'}`;
    const body =
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Project Type: ${form.projectType || '—'}\n` +
      `Budget: ${form.budget || '—'}\n\n` +
      `${form.message}\n`;
    window.location.href =
      `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    if (!validate()) return;

    setStatus('submitting');

    if (WEB3FORMS_ACCESS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New project inquiry from ${form.name}`,
            from_name: form.name,
            email: form.email,
            project_type: form.projectType,
            budget: form.budget,
            message: form.message,
          }),
        });
        const data = await res.json();
        setStatus(data.success ? 'success' : 'error');
      } catch {
        setStatus('error');
      }
    } else {
      // Zero-setup fallback: open the visitor's mail client pre-filled
      submitViaMailto();
      setStatus('success');
    }
  };

  const reset = () => {
    setForm({ name: '', email: '', projectType: '', budget: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  return (
    <>
      <section className="contact-section" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label contact-label">Connect</div>
          <h2 className="contact-big">
            Let&apos;s Build<br />
            Something <span>Extraordinary</span>
          </h2>
          <p className="contact-sub">
            Available for AI engineering contracts, infrastructure consulting,
            and high-impact digital architectural roles worldwide.
          </p>

          <motion.div
            className="contact-links"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.12 } } }}
          >
            <motion.a
              href={`mailto:${email}`}
              className="contact-pill glass-panel interactive"
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
            >
              <Mail size={18} className="contact-icon" />
              <span className="pill-text">{email}</span>
            </motion.a>

            <motion.a
              href={telHref}
              className="contact-pill glass-panel interactive"
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
            >
              <Phone size={18} className="contact-icon" />
              <span className="pill-text">{phone}</span>
            </motion.a>

            <motion.a
              href={linkedin}
              className="contact-pill glass-panel interactive"
              target="_blank"
              rel="noopener noreferrer"
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
            >
              <LinkedInIcon />
              <span className="pill-text">{linkedinHandle}</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ── Inquiry form ── */}
        <motion.div
          className="inquiry-wrap glass-panel"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                className="inquiry-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <CheckCircle2 size={44} className="success-icon" />
                <h3>Message on its way.</h3>
                <p>
                  {WEB3FORMS_ACCESS_KEY
                    ? "Thanks — your inquiry landed in my inbox. I'll get back to you shortly."
                    : "Your email app should have opened with the details pre-filled. Hit send and I'll get back to you shortly."}
                </p>
                <button className="btn btn-outline interactive" onClick={reset}>
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="inquiry-form"
                onSubmit={onSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="inquiry-head">
                  <h3>Start a project inquiry</h3>
                  <p>Tell me what you&apos;re building — I usually reply within a day.</p>
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="iq-name">Name</label>
                    <input
                      id="iq-name"
                      type="text"
                      className={`interactive ${errors.name ? 'invalid' : ''}`}
                      value={form.name}
                      onChange={setField('name')}
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <span className="field-err">{errors.name}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="iq-email">Email</label>
                    <input
                      id="iq-email"
                      type="email"
                      className={`interactive ${errors.email ? 'invalid' : ''}`}
                      value={form.email}
                      onChange={setField('email')}
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <span className="field-err">{errors.email}</span>}
                  </div>
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="iq-type">Project type</label>
                    <select
                      id="iq-type"
                      className="interactive"
                      value={form.projectType}
                      onChange={setField('projectType')}
                    >
                      <option value="">Select…</option>
                      {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="iq-budget">Budget range</label>
                    <select
                      id="iq-budget"
                      className="interactive"
                      value={form.budget}
                      onChange={setField('budget')}
                    >
                      <option value="">Select…</option>
                      {BUDGET_RANGES.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="iq-msg">Message</label>
                  <textarea
                    id="iq-msg"
                    rows={5}
                    className={`interactive ${errors.message ? 'invalid' : ''}`}
                    value={form.message}
                    onChange={setField('message')}
                    placeholder="What are you building, and what do you need help with?"
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <span className="field-err">{errors.message}</span>}
                </div>

                {status === 'error' && (
                  <div className="form-error-banner">
                    Something went wrong sending that. Please email me directly at {email}.
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary inquiry-submit interactive"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <><Loader2 size={16} className="spin" /> Sending…</>
                  ) : (
                    <>Send Inquiry <Send size={16} /></>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      <style>{`
        .contact-section {
          text-align: center;
          padding: 160px 48px;
          position: relative;
          z-index: 10;
        }
        .contact-label {
          justify-content: center;
        }
        .contact-big {
          font-family: var(--font-heading);
          font-size: clamp(36px, 8vw, 84px);
          font-weight: 800;
          margin-bottom: 24px;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #fff;
        }
        .contact-big span {
          color: var(--accent);
          text-shadow: 0 0 20px var(--accent-glow);
        }
        .contact-sub {
          font-size: clamp(15px, 2vw, 18px);
          color: var(--text-muted);
          margin-bottom: 56px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.7;
        }
        .contact-links {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .contact-pill {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 28px;
          border-radius: 12px;
          text-decoration: none;
          color: #fff;
          font-size: 13px;
          font-family: var(--font-mono);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          min-width: 0;
          word-break: break-all;
        }
        .contact-icon {
          color: var(--accent);
          flex-shrink: 0;
        }
        .pill-text {
          letter-spacing: 0.03em;
          opacity: 0.9;
        }

        /* ── Inquiry form ── */
        .inquiry-wrap {
          max-width: 680px;
          margin: 64px auto 0;
          padding: 44px;
          text-align: left;
        }
        .inquiry-head { margin-bottom: 28px; }
        .inquiry-head h3 {
          font-size: clamp(20px, 3vw, 26px);
          font-weight: 600;
          color: #fff;
          margin-bottom: 8px;
        }
        .inquiry-head p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .inquiry-form { display: flex; flex-direction: column; gap: 20px; }
        .field-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .field { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
        .field label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--text-muted);
          opacity: 0.75;
        }
        .field input,
        .field select,
        .field textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 13px 15px;
          color: #fff;
          font-family: var(--font-main);
          font-size: 14px;
          transition: border-color 0.3s, box-shadow 0.3s, background 0.3s;
          outline: none;
        }
        .field textarea { resize: vertical; min-height: 120px; line-height: 1.6; }
        .field select {
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a0a0a0' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 15px center;
          padding-right: 38px;
          cursor: pointer;
        }
        .field select option { background: #0a0a0a; color: #fff; }
        .field input::placeholder,
        .field textarea::placeholder { color: rgba(255,255,255,0.28); }
        .field input:focus,
        .field select:focus,
        .field textarea:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(0,163,255,0.12);
          background: rgba(0,163,255,0.03);
        }
        .field input.invalid,
        .field textarea.invalid { border-color: #f87171; }
        .field-err { font-size: 12px; color: #f87171; }

        .form-error-banner {
          font-size: 13px;
          color: #fca5a5;
          background: rgba(248, 113, 113, 0.08);
          border: 1px solid rgba(248, 113, 113, 0.2);
          padding: 12px 16px;
          border-radius: 8px;
          word-break: break-word;
        }

        .inquiry-submit {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .inquiry-submit:disabled { opacity: 0.7; cursor: default; }
        .spin { animation: spin 0.9s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .inquiry-success {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          padding: 24px 8px;
        }
        .success-icon { color: #4ade80; }
        .inquiry-success h3 { font-size: clamp(20px, 3vw, 26px); color: #fff; font-weight: 600; }
        .inquiry-success p { font-size: 14px; color: var(--text-muted); line-height: 1.7; max-width: 440px; }
        .inquiry-success .btn { margin-top: 12px; }

        @media (max-width: 900px) {
          .contact-section { padding: 100px 24px; }
          .contact-links { flex-direction: column; align-items: stretch; }
          .contact-pill {
            width: 100%;
            justify-content: flex-start;
            padding: 16px 24px;
          }
        }
        @media (max-width: 640px) {
          .inquiry-wrap { padding: 28px 22px; margin-top: 48px; }
          .field-row { grid-template-columns: 1fr; gap: 18px; }
          .inquiry-submit { align-self: stretch; justify-content: center; }
        }
        @media (max-width: 480px) {
          .contact-section { padding: 80px 20px; }
          .contact-big { font-size: clamp(32px, 10vw, 52px); }
          .contact-sub { margin-bottom: 40px; }
          .contact-pill { font-size: 12px; padding: 14px 20px; gap: 10px; }
        }
      `}</style>
    </>
  );
};

export default Contact;
