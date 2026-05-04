import { useState, useEffect, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShakthiRegisterPopup, useShakthiRegister } from "@/components/ShakthiRegisterPopup";
import s from "./ShakthiV1.module.css";

const hooks = [
  { title: <>Brilliant in your head.<em>Forgettable out loud.</em></>, sub: <>Your thinking is sharp. The way it is landing is not.<br /><strong>The Unfiltered Voice</strong> is a focused <strong>6-hour programme</strong> that closes the gap between what you think and how you are heard — through <strong>personality-aligned communication.</strong></> },
  { title: <>The idea was yours.<em>Someone else got the credit.</em></>, sub: <>Not because your idea was weaker. Because it did not land the way it deserved to.<br /><strong>The Unfiltered Voice</strong> teaches you to communicate with the precision and presence your thinking already deserves. <strong>Harvard ManageMentor content included.</strong></> },
  { title: <>You know what you want to say.<em>But it never comes out the way you meant it.</em></>, sub: <><strong>The Unfiltered Voice</strong> is a focused <strong>6-hour communication programme</strong> that teaches you to communicate as yourself.<br />Louder. Polished. <strong>And precisely you.</strong></> },
];

const curriculum = [
  { num: "01", title: "Discover your Communication Brand", desc: "Every person has a natural communication identity. Before we change anything, we identify yours. Calm. Direct. Warm. Analytical. Your brand is not a weakness — it is the architecture everything else builds on." },
  { num: "02", title: "Align communication to who you are", desc: "We do not fix you. We sharpen what is already there. A calm communicator learns to bring warmth without performing energy. A direct communicator learns to bring connection without losing edge." },
  { num: "03", title: "Body language and tone", desc: "How you show up physically and vocally — and how to make both work with you, not against you. Subtle shifts that change how people receive what you say before you finish the sentence." },
  { num: "04", title: "Public speaking and stage presence", desc: "How to speak in front of a group from your own centre — not a borrowed style. Practical tools for managing nervousness and showing up with authority in any room, any size." },
  { num: "05", title: "Listening as a communication skill", desc: "The half of communication nobody trains. Active, intentional listening that changes the quality of every conversation you have — and how people respond to you after." },
  { num: "06", title: "Harvard ManageMentor guided modules", desc: "Two hours of structured Harvard ManageMentor content — world-class frameworks on communication made immediately practical. Woven into the programme, not added on.", tag: true },
];

const forYouItems = [
  "You leave meetings having not said what you meant to say",
  "You have good ideas that do not land the way you intend",
  "Your thinking is strong but your delivery lets you down",
  "You want to communicate more clearly without changing who you are",
  "You are stepping into a bigger role and need your communication to match",
  "You are tired of generic communication advice that does not fit your style",
];

const ShakthiV1 = () => {
  const [currentHook, setCurrentHook] = useState(0);
  const switchHook = useCallback((index: number) => setCurrentHook(index), []);
  const { formData, updateField, popupOpen, setPopupOpen, handleSubmit } = useShakthiRegister();

  useEffect(() => {
    const interval = setInterval(() => setCurrentHook(prev => (prev + 1) % 3), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={s.page}>
      <Helmet>
        <title>The Unfiltered Voice — Shakthi V1 | Success369</title>
        <meta name="description" content="Shakthi — The Unfiltered Voice. A 6-hour personality-aligned communication programme by Success369." />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </Helmet>

      <Navbar />

      {/* HERO */}
      <section className={s.hero}>
        <div className={s.heroInner}>
          <div className={s.heroBadge}>Shakthi &nbsp;·&nbsp; The Unfiltered Voice</div>
          <div className={s.hookSwitcher}>
            {hooks.map((hook, i) => (
              <div key={i} className={i === currentHook ? s.hookActive : s.hook}>
                <h1>{hook.title}</h1>
                <p className={s.heroSub}>{hook.sub}</p>
              </div>
            ))}
          </div>
          <div className={s.hookDots}>
            {[0, 1, 2].map(i => (
              <button key={i} className={`${s.dot} ${i === currentHook ? s.dotActive : ""}`} onClick={() => switchHook(i)} />
            ))}
          </div>
          <div className={s.heroBtns}>
            <a href="#register" className={s.btnPrimary}>Register Now — ₹3,000</a>
            <a href="#free-session" className={s.btnOutline}>Take a Free Session</a>
          </div>
          <div className={s.heroTrust}>
            <div className={`${s.trustItem} ${s.trustHarvard}`}>★ &nbsp;Harvard ManageMentor Content Included</div>
            <div className={s.trustItem}>Cohort of 15–25</div>
            <div className={s.trustItem}>2 Hours × 3 Sessions</div>
            <div className={s.trustItem}>In-Person &amp; Online</div>
          </div>
        </div>
      </section>

      {/* TENSION */}
      <div className={s.tension}>
        <p>"Most communication training teaches you how to speak. The Unfiltered Voice teaches you how to speak as yourself."</p>
      </div>

      {/* PILLARS */}
      <section className={`${s.section} ${s.pillars}`}>
        <div className={s.maxW}>
          <div className={s.sectionLabel}>Why Shakthi</div>
          <h2 className={s.sectionTitle}>3 things that make<br />Shakthi special.</h2>
          <p className={s.sectionBody}>Three things that set The Unfiltered Voice apart from every communication programme you have come across.</p>
          <div className={s.pillarsGrid}>
            <div className={s.pillarCard}>
              <div className={s.pillarIcon}>📚</div>
              <h3>World-class content from Harvard ManageMentor</h3>
              <p>Success369 holds a licence to incorporate curated content from Harvard ManageMentor — the professional skill development platform of Harvard Business School, trusted by thousands of organisations globally. This is not generic material repurposed for a workshop. It is world-class research on communication, leadership, and human behaviour — brought into The Unfiltered Voice and made immediately applicable to how you show up in your work and life.</p>
            </div>
            <div className={s.pillarCard}>
              <div className={s.pillarIcon}>🎯</div>
              <h3>Focused, specific skill development</h3>
              <p>Most training programmes try to cover everything — and end up changing nothing. The Unfiltered Voice does one thing: communication. Every hour of the programme is focused on this single skill, gone deep. You will not leave with a list of concepts to remember. You will leave with a specific, practised capability you can use in the next conversation you have.</p>
            </div>
            <div className={s.pillarCard}>
              <div className={s.pillarIcon}>🧬</div>
              <h3>Personality-aligned communication</h3>
              <p>Every other communication programme starts from the outside — posture, eye contact, voice projection, frameworks to memorise. The Unfiltered Voice starts from the inside. We begin by identifying your natural communication identity: how you think, how you process, how you naturally express. Then we build your communication skill on top of that — not instead of it.</p>
            </div>
          </div>
          <div className={s.harvardNote}>
            <div>
              <p><strong>Harvard ManageMentor content included.</strong> Shakthi features curated content from Harvard ManageMentor — developed by Harvard Business School, the gold standard in management education globally. This is not a Harvard programme. It is a Success369 programme that uses Harvard ManageMentor as one of its learning foundations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section className={`${s.section} ${s.curriculum}`}>
        <div className={s.maxW}>
          <div className={s.sectionLabel}>Programme Content</div>
          <h2 className={s.sectionTitle}>What the 6 hours cover</h2>
          <div className={s.curriculumMeta}>
            <div className={s.metaChip}><span>🗓</span> 2 Hours × 3 Sessions</div>
            <div className={s.metaChip}><span>👤</span> Facilitated by Coach — 4 Hours</div>
            <div className={s.metaChip}><span>📖</span> Harvard ManageMentor — 2 Hours</div>
            <div className={s.metaChip}><span>👥</span> Cohort of 15–25</div>
          </div>
          <div className={s.curriculumGrid}>
            {curriculum.map((item) => (
              <div key={item.num} className={s.curItem}>
                <div className={s.curNum}>{item.num}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                {item.tag && <span className={s.harvardTag}>Harvard ManageMentor Content</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BATCH FORMAT */}
      <section className={`${s.section} ${s.batch}`}>
        <div className={s.maxW}>
          <div className={s.sectionLabel}>How It Runs</div>
          <h2 className={s.sectionTitle}>2 hours. 3 sessions.<br />One complete skill.</h2>
          <div className={s.batchCards}>
            {[
              { session: "Session 1", title: "Communication Brand + Body Language", desc: "Identify your natural communication identity. Understand your strengths and the specific adjustments that will make them sharper.", badge: "2 Hours" },
              { session: "Session 2", title: "Public Speaking + Listening", desc: "Build presence for groups and 1-on-1. Develop listening as a deliberate skill that transforms how people engage with you.", badge: "2 Hours" },
              { session: "Session 3", title: "Harvard ManageMentor + Commitment", desc: "Apply Harvard ManageMentor frameworks to your specific communication gaps. Leave with a personal commitment you will actually keep.", badge: "2 Hours · HMM Content" },
            ].map((item, i) => (
              <div key={i} className={s.batchCard}>
                <div className={s.batchDay}>{item.session}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <div className={s.badge}>{item.badge}</div>
              </div>
            ))}
          </div>
          <div className={s.batchNote}>Sessions are held on consecutive weeks. You attend all three. Each one builds directly on the last. Small cohort — maximum 25 participants.</div>
        </div>
      </section>

      {/* FOR YOU */}
      <section className={`${s.section} ${s.foryou}`}>
        <div className={s.maxW}>
          <div className={s.sectionLabel}>Is This For You</div>
          <h2 className={s.sectionTitle}>This is for you if —</h2>
          <div className={s.recognitionGrid}>
            {forYouItems.map((item, i) => (
              <div key={i} className={s.recItem}>
                <div className={s.recCheck}>✓</div>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <div className={s.notFor}>
            <p><strong>This is not just another public speaking performance course.</strong> It is not just about sounding impressive or learning techniques that feel borrowed. It is about being understood — clearly, authentically, and entirely on your own terms.</p>
          </div>
        </div>
      </section>

      {/* FREE SESSION */}
      <section className={`${s.section} ${s.freesession}`} id="free-session">
        <div className={s.maxW}>
          <div className={s.sectionLabel}>Try Before You Commit</div>
          <h2 className={s.sectionTitle}>Not sure yet?<br />Start with a free session.</h2>
          <p className={s.sectionBody}>Before you register, experience it. Our free 45-minute taster session gives you a direct feel for the Shakthi approach — and helps you decide if Communication is the right module for where you are right now.</p>
          <div className={s.sessionSlots}>
            <div className={s.slotCard}>
              <div className={s.slotDay}>Every Wednesday</div>
              <div className={s.slotTime}>7:00 PM IST</div>
              <div className={s.slotDetail}>
                <span>45 minutes &nbsp;·&nbsp; Online</span>
                <span>Free &nbsp;·&nbsp; No commitment required</span>
              </div>
            </div>
            <div className={s.slotCard}>
              <div className={s.slotDay}>Every Sunday</div>
              <div className={s.slotTime}>11:30 AM IST</div>
              <div className={s.slotDetail}>
                <span>45 minutes &nbsp;·&nbsp; Online</span>
                <span>Free &nbsp;·&nbsp; No commitment required</span>
              </div>
            </div>
          </div>
          <div className={s.sessionCta}>
            <a href="mailto:hello@success369.org?subject=Free%20Shakthi%20Session%20Booking&body=Hi%2C%20I%20would%20like%20to%20book%20a%20free%20Shakthi%20session." className={s.btnSession}>Book Your Free Session</a>
          </div>
        </div>
      </section>

      {/* REGISTER */}
      <section className={`${s.section} ${s.register}`} id="register">
        <div className={s.maxW}>
          <div className={s.sectionLabel}>Secure Your Spot</div>
          <h2 className={s.sectionTitle}>Ready to close the gap?</h2>
          <div className={s.registerBox}>
            <div className={s.registerDetails}>
              <h3>Shakthi — The Unfiltered Voice</h3>
              {[
                ["Format", "2 Hours × 3 Sessions"],
                ["Total Duration", "6 Hours"],
                ["Cohort Size", "Max 25 Participants"],
                ["Delivery", "In-Person & Online"],
                ["Content", "Success369 + Harvard ManageMentor"],
              ].map(([label, value]) => (
                <div key={label} className={s.detailRow}>
                  <span className={s.detailLabel}>{label}</span>
                  <span className={s.detailValue}>{value}</span>
                </div>
              ))}
              <div className={s.detailRow}>
                <span className={s.detailLabel}>Investment</span>
                <span className={`${s.detailValue} ${s.price}`}>₹3,000</span>
              </div>
              <br />
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", lineHeight: 1.6 }}>Small cohort. Limited spots. Once full, registration closes until the next batch opens.</p>
            </div>
            <div className={s.registerForm}>
              <h3>Register — Secure Your Spot</h3>
              <div className={s.formRow}>
                <div className={s.formGroup}><label>First Name *</label><input type="text" placeholder="Your first name" value={formData.firstName} onChange={e => updateField("firstName", e.target.value)} /></div>
                <div className={s.formGroup}><label>Last Name *</label><input type="text" placeholder="Your last name" value={formData.lastName} onChange={e => updateField("lastName", e.target.value)} /></div>
              </div>
              <div className={s.formGroup}><label>Email Address *</label><input type="email" placeholder="your@email.com" value={formData.email} onChange={e => updateField("email", e.target.value)} /></div>
              <div className={s.formGroup}><label>Phone Number *</label><input type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={e => updateField("phone", e.target.value)} /></div>
              <div className={s.formGroup}><label>Organisation / Company</label><input type="text" placeholder="Where do you work? (optional)" value={formData.organisation} onChange={e => updateField("organisation", e.target.value)} /></div>
              <div className={s.formGroup}>
                <label>How did you hear about Shakthi?</label>
                <select value={formData.heardFrom} onChange={e => updateField("heardFrom", e.target.value)}><option value="">Select an option</option><option>Instagram</option><option>Friend or Colleague</option><option>Success369 Community</option><option>LinkedIn</option><option>Other</option></select>
              </div>
              <button className={s.btnRegister} onClick={handleSubmit}>Register Now — Pay ₹3,000</button>
              <p className={s.formNote}>Your registration details will be sent via email. Your spot is confirmed after payment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* COMING SOON */}
      <section className={`${s.section} ${s.coming}`}>
        <div className={s.maxW}>
          <div className={s.sectionLabel} style={{ justifyContent: "center" }}>More Modules Coming</div>
          <h2 className={s.sectionTitle}>Communication is just the beginning.</h2>
          <p className={s.sectionBody} style={{ margin: "16px auto 48px", textAlign: "center" }}>More Shakthi modules are in development. Each one follows the same principle — one skill, gone deep. Be the first to know when they launch.</p>
          <div className={s.modulesStrip}>
            <div className={`${s.moduleTag} ${s.moduleTagActive}`}>The Unfiltered Voice ✓ Available</div>
            <div className={s.moduleTag}>Networking</div>
            <div className={s.moduleTag}>Personal Branding</div>
            <div className={s.moduleTag}>Consistency</div>
            <div className={s.moduleTag}>Commitment</div>
            <div className={s.moduleTag}>Credibility</div>
          </div>
          <div className={s.notifyBar}>
            <input type="email" placeholder="Enter your email" />
            <button>Notify Me</button>
          </div>
        </div>
      </section>

      <ShakthiRegisterPopup open={popupOpen} onOpenChange={setPopupOpen} formData={formData} />
      <Footer />
    </div>
  );
};

export default ShakthiV1;
