
import React, { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  GraduationCap,
  Layers,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
  FileText
} from 'lucide-react';

import Header from './components/Header';
import AuthModal from './components/AuthModal';

const cards = [
  {
    icon: BookOpen,
    title: 'General Education',
    desc: 'Build a strong foundation across core subjects.',
    items: 'English · Filipino · Math · Science'
  },
  {
    icon: GraduationCap,
    title: 'Professional Education',
    desc: 'Review principles, practice, and foundations of teaching.',
    items: 'Pedagogy · Assessment · Learning'
  },
  {
    icon: Layers,
    title: 'Major / Specialization',
    desc: 'Focus on the subject area of your future teaching career.',
    items: 'Subject-specific preparation'
  }
];

function Tile({ icon: Icon, title, desc, tag }) {
  return (
    <article className="tile">
      <div className="tile-icon">
        <Icon size={24} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
        {tag && <span className="tag">{tag}</span>}
      </div>
      <ArrowUpRight className="tile-arrow" />
    </article>
  );
}

export default function App() {
  const [auth, setAuth] = useState(null);

  return (
    <>
      <Header onAuth={setAuth} />

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="dot" />
                YOUR LET PREPARATION PARTNER
              </span>

              <h1>
                Prepare with purpose.
                <br />
                <span>Teach with confidence.</span>
              </h1>

              <p>
                A structured review experience for aspiring Filipino teachers
                preparing for the Licensure Examination for Professional Teachers.
              </p>

              <div className="hero-buttons">
                <a className="button button-primary" href="#question-bank">
                  Explore reviewers <ArrowUpRight size={18} />
                </a>

                <a className="button button-outline" href="#practice">
                  Start practicing
                </a>
              </div>

              <div className="hero-trust">
                <span>
                  <ShieldCheck size={17} /> Reference-based learning
                </span>
                <span>
                  <Users size={17} /> Built for LET aspirants
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />

              <div className="book-stack">
                <BookOpen size={100} />
              </div>

              <div className="floating-card float-top">
                <CheckCircle2 />
                <span>Study with structure</span>
              </div>

              <div className="floating-card float-bottom">
                <Target />
                <span>Track your progress</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section categories" id="question-bank">
          <div className="section-top">
            <div>
              <p className="eyebrow dark-eyebrow">YOUR REVIEW PATH</p>
              <h2>Choose your review area</h2>
              <p className="section-desc">
                Organize your preparation around the key components of the LET.
              </p>
            </div>
          </div>

          <div className="category-grid">
            {cards.map((c) => (
              <article className="category-card" key={c.title}>
                <div className="category-icon">
                  <c.icon size={27} />
                </div>

                <h3>{c.title}</h3>
                <p>{c.desc}</p>

                <span className="category-items">{c.items}</span>

                <a href="#practice" className="card-link">
                  Explore questions <ArrowUpRight size={17} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section feature-section" id="practice">
          <div className="section-top">
            <div>
              <p className="eyebrow dark-eyebrow">
                LEARN · PRACTICE · IMPROVE
              </p>
              <h2>Build knowledge through practice</h2>
            </div>
          </div>

          <div className="feature-grid">
            <Tile
              icon={FileText}
              title="Practice Tests"
              desc="Practice by component, subject, and topic. Review explanations and strengthen your understanding."
              tag="Practice at your own pace"
            />

            <Tile
              icon={Target}
              title="Mock Examinations"
              desc="A dedicated exam simulation experience with timed sessions and results."
              tag="Exam simulation"
            />

            <Tile
              icon={Brain}
              title="AI Tutor"
              desc="A future learning assistant designed to help explain concepts and guide review."
              tag="Planned feature"
            />
          </div>
        </section>

        <section className="progress-band" id="resources">
          <div className="progress-copy">
            <p className="eyebrow">YOUR PROGRESS, YOUR PLAN</p>

            <h2>Make every review session count.</h2>

            <p>
              Track performance, discover topics to revisit, and keep your
              preparation organized.
            </p>

            <a className="button button-primary" href="#reviewers">
              Explore learning tools <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="progress-art">
            <div className="progress-art-icon">
              <Lightbulb size={70} />
            </div>

            <div className="progress-pill">
              Consistent learning <CheckCircle2 />
            </div>
          </div>
        </section>

        <section className="section reviewers" id="reviewers">
          <div className="section-top">
            <div>
              <p className="eyebrow dark-eyebrow">CONTENT QUALITY</p>
              <h2>Study with trusted references</h2>

              <p className="section-desc">
                Review materials and practice questions should be carefully
                sourced, reviewed, and aligned with relevant LET coverage.
              </p>
            </div>
          </div>

          <div className="trust-grid">
            <div>
              <ShieldCheck />
              <h3>Reference-based</h3>
              <p>
                Questions should be grounded in reliable educational references.
              </p>
            </div>

            <div>
              <GraduationCap />
              <h3>LET-oriented</h3>
              <p>
                Content organized around exam components and applicable
                competencies.
              </p>
            </div>

            <div>
              <CheckCircle2 />
              <h3>Quality reviewed</h3>
              <p>
                Editorial review and answer explanations are part of our content
                standards.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-icon">
              <BookOpen />
            </span>

            <span>
              Sagot<span className="brand-accent">Kita</span>
            </span>
          </a>

          <p>Helping aspiring Filipino teachers prepare with confidence.</p>

          <div className="footer-links">
            <a href="#reviewers">Reviewers</a>
            <a href="#question-bank">Question Bank</a>
            <a href="#practice">Practice</a>
            <a href="#resources">Resources</a>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 SagotKita. Learning platform in development.
        </div>
      </footer>

      {auth && (
        <AuthModal mode={auth} onClose={() => setAuth(null)} />
      )}
    </>
  );
}
