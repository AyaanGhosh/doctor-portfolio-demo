import { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Award, CalendarDays, Check,
  ChevronDown, Clock3, HeartPulse, MapPin, Menu, Moon, Phone,
  ShieldCheck, Sparkles, Sun, Stethoscope, X
} from 'lucide-react'
import './App.css'

const navItems = [
  ['Impact', '#impact'],
  ['About', '#about'],
  ['Expertise', '#expertise'],
  ['Approach', '#approach'],
  ['Contact', '#contact'],
]

const impactStats = [
  { value: '100+', label: 'Lives saved' },
  { value: '500+', label: 'Successful operations' },
  { value: '10+', label: 'Years of service' },
]

const expertise = [
  { number: '01', title: 'Clinical consultation', text: 'Thoughtful assessment and clear guidance tailored to each individual.', icon: Stethoscope },
  { number: '02', title: 'Preventive care', text: 'Practical advice focused on long-term wellbeing and informed choices.', icon: ShieldCheck },
  { number: '03', title: 'Personalised care plans', text: 'A considered plan shaped around your concerns, needs and goals.', icon: HeartPulse },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(true)
  const [faqOpen, setFaqOpen] = useState(0)

  return (
    <main className={dark ? 'site dark' : 'site'}>
      <div className="demo-banner"><Sparkles size={14} /> PORTFOLIO DEMO · SAMPLE DOCTOR PROFILE AND DETAILS</div>
      <header className="header">
        <a className="brand" href="#top" aria-label="Dr Aanya Mehta home">
          <span className="brand-mark"><PlusMark /></span>
          <span><strong>Dr. Aanya Mehta</strong><small>DERMATOLOGY & WELLNESS</small></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact">Book a consultation <ArrowUpRight size={15} /></a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle colour theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> COMPASSIONATE CARE. CLEAR GUIDANCE.</div>
          <h1>Healthy skin.<br /><em>Confident</em> you.</h1>
          <p className="hero-intro">A thoughtful, personalised approach to dermatology — helping you understand your skin and make informed choices about your care.</p>
          <div className="hero-buttons">
            <a className="button button-dark" href="#contact">Request an appointment <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#about">Get to know me <ArrowDown size={16} /></a>
          </div>
          <div className="hero-note"><span className="note-icon"><Check size={15} /></span><span>Patient-first care, with time to listen.</span></div>
        </div>
        <div className="hero-visual">
          <div className="holo-stage" aria-hidden="true">
            <div className="holo-grid-plane" />
            <div className="holo-ring holo-ring-a" />
            <div className="holo-ring holo-ring-b" />
            <div className="holo-ring holo-ring-c" />
            <div className="holo-core"><span>+</span><small>MED / AI</small></div>
            <span className="holo-node node-a" /><span className="holo-node node-b" /><span className="holo-node node-c" />
          </div>
          <div className="holo-label holo-label-top"><span className="live-dot" /> BIO-SYNC <b>ACTIVE</b></div>
          <div className="holo-label holo-label-bottom">CLINICAL PRECISION <span>/// 2026</span></div>
          <div className="portrait-frame">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85" alt="Portrait of a medical professional, used as a sample demo image" />
            <div className="portrait-shade" />
            <div className="portrait-caption"><span className="caption-dot" /> YOUR HEALTH, MY PRIORITY</div>
          </div>
          <div className="floating-card"><span className="float-icon"><Award size={20} /></span><span><strong>Professional care</strong><small>Built around your needs</small></span></div>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <span className="visual-index">01 / PERSONAL CARE</span>
        </div>
      </section>

      <div className="trust-strip">
        <div><span className="strip-icon"><Stethoscope /></span><span><strong>Evidence-informed</strong><small>Thoughtful clinical guidance</small></span></div>
        <div><span className="strip-icon"><HeartPulse /></span><span><strong>Patient-focused</strong><small>Care that starts with listening</small></span></div>
        <div><span className="strip-icon"><CalendarDays /></span><span><strong>Easy to connect</strong><small>Simple appointment enquiries</small></span></div>
      </div>

      <section className="impact-section" id="impact">
        <div className="impact-inner">
          <div className="section-kicker">A RECORD OF CARE · SAMPLE STATISTICS</div>
          <div className="impact-heading">
            <h2>Experience that makes<br /><em>a meaningful difference.</em></h2>
            <p>These example highlights show how a doctor's experience and work can be presented clearly.</p>
          </div>
          <div className="impact-grid">
            {impactStats.map((stat) => <div className="impact-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
          <p className="impact-disclaimer">DEMO FIGURES ONLY — 100+ lives saved, 500+ successful operations and 10+ years of service are illustrative placeholders, not verified claims. Replace each figure with accurate information confirmed by the doctor before publishing.</p>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-kicker">01 — ABOUT THE DOCTOR</div>
        <div className="about-grid">
          <div><h2>Care is more than a consultation. <em>It's a conversation.</em></h2></div>
          <div className="about-copy"><p className="lead">Hello, I'm Dr. Aanya Mehta.</p><p>This sample profile represents a dermatologist who believes that good care begins with understanding the person behind the concern. My aim is to make every interaction clear, respectful and reassuring.</p><p className="demo-disclaimer">Demo content: replace this introduction, qualifications and all professional information with verified details supplied by the actual doctor before publishing.</p><a href="#contact" className="inline-link">Let's connect <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="credentials">
          <div><span className="credential-label">QUALIFICATIONS · SAMPLE</span><strong>MBBS, MD (Dermatology)</strong><small>Illustrative credentials only</small></div>
          <div><span className="credential-label">PRACTICE</span><strong>Dermatology & Skin Health</strong><small>Sample speciality description</small></div>
          <div><span className="credential-label">LOCATION</span><strong>Kolkata, West Bengal</strong><small>Sample clinic location</small></div>
        </div>
      </section>

      <section className="expertise-section" id="expertise">
        <div className="section expertise-inner">
          <div className="section-kicker">02 — AREAS OF EXPERTISE</div>
          <div className="expertise-heading"><h2>Guidance for your<br /><em>wellbeing journey.</em></h2><p>Explore the sample services below. The final list can be customised to reflect the doctor's actual qualifications and scope of practice.</p></div>
          <div className="service-grid">{expertise.map((item) => { const Icon = item.icon; return <article className="service-card" key={item.number}><div className="service-top"><span>{item.number}</span><Icon size={23} /></div><h3>{item.title}</h3><p>{item.text}</p><a href="#contact" aria-label={'Enquire about ' + item.title}><ArrowUpRight size={18} /></a></article> })}</div>
        </div>
      </section>

      <section className="section approach-section" id="approach">
        <div className="approach-visual"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85" alt="Medical professional discussing care with a patient" /><div className="image-tag">A MORE PERSONAL APPROACH</div></div>
        <div className="approach-copy"><div className="section-kicker">03 — THE APPROACH</div><h2>Clarity at every <em>step.</em></h2><p>Healthcare can feel overwhelming. This sample section explains how a doctor can make the experience more approachable through open communication and clear next steps.</p><div className="approach-points"><div><span>01</span><p><strong>Listen first</strong><small>Understand your concerns and expectations.</small></p></div><div><span>02</span><p><strong>Explain clearly</strong><small>Discuss suitable options in easy-to-understand language.</small></p></div><div><span>03</span><p><strong>Plan together</strong><small>Agree on practical next steps and follow-up where appropriate.</small></p></div></div></div>
      </section>

      <section className="faq-section">
        <div className="section faq-grid"><div><div className="section-kicker">04 — COMMON QUESTIONS</div><h2>A few things<br /><em>you may ask.</em></h2><p>Helpful information before you get in touch.</p></div><div className="faq-list">{[{q:'How can I request an appointment?',a:'Use the enquiry section below to share your preferred date and contact details. The clinic can confirm availability directly.'},{q:'What should I bring to a consultation?',a:'You may wish to bring relevant previous prescriptions, reports and a note of your concerns. Follow any specific instructions shared by the clinic.'},{q:'Is this website a substitute for medical advice?',a:'No. This website is an informational profile only. Please speak directly with a qualified healthcare professional for advice about your situation.'}].map((item,i)=><div className="faq-item" key={item.q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{item.q}</span><ChevronDown className={faqOpen===i?'chevron rotated':'chevron'} size={19}/></button>{faqOpen===i&&<p>{item.a}</p>}</div>)}</div></div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-glow" /><div className="section contact-inner"><div className="section-kicker">05 — GET IN TOUCH</div><div className="contact-grid"><div><h2>Let's take the<br /><em>next step.</em></h2><p>For appointment enquiries or general clinic information, use the contact details provided by the practice.</p><div className="contact-details"><div><MapPin size={18}/><span><strong>Clinic location</strong><small>Kolkata, West Bengal · Sample address</small></span></div><div><Clock3 size={18}/><span><strong>Clinic hours</strong><small>By appointment · Please confirm timings</small></span></div><div><Phone size={18}/><span><strong>Phone</strong><small>+91 XXXXX XXXXX · Demo placeholder</small></span></div></div></div><div className="contact-card"><span className="contact-card-icon"><CalendarDays size={23}/></span><h3>Appointment enquiry</h3><p>Ready to connect? Reach out to the clinic to enquire about availability.</p><a className="button button-dark full-button" href="mailto:appointments@example.com?subject=Appointment%20enquiry%20-%20Doctor%20Portfolio%20Demo">Send an enquiry <ArrowUpRight size={17}/></a><small>Demo link only — replace with the doctor's verified contact method.</small></div></div></div></section>

      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><PlusMark /></span><span><strong>Dr. Aanya Mehta</strong><small>DERMATOLOGY & WELLNESS</small></span></a><span>© 2026 · Sample doctor portfolio website</span><a href="#top" className="back-top">Back to top ↑</a></footer>
    </main>
  )
}

function PlusMark() { return <span className="plus-mark">+</span> }

export default App
