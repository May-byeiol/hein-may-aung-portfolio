import React, { useState } from 'react'
import Skills from './Skills/skills.jsx'
import './App.css'
import './PortfolioTypography.css'
import aboutPhoto from './aboutme.jpeg'
import PortfolioChatbot from './PortfolioChatbot.jsx'
import AllCareDetails from './AllCareDetails.jsx'
const projects = [
  ['Pet Heaven', 'Web', 'A web application for a pet charity that connects prospective adopters with cats and dogs in need of a home. It supports adoption applications and pet surrender requests.', 'React · jQuery · MySQL'],
  ['Home Cleaning Website', 'Web', 'A service website that helps a home cleaning business present and manage its offerings, making it easier for customers to explore services and enquire about bookings.', 'HTML · CSS · JavaScript · Java · Spring Boot · PL/SQL'],
  ['School Management System', 'Web', 'This web application brings student enrollment and school administration into one place. Students and parents can use it for enrollment, while staff can manage the administrative work that goes with it.', 'Java · J2EE · jQuery · MySQL'],
  ['Car Rental Service', 'Web', 'This website lets customers browse cars and book a vehicle online. The rental business can use the same system to keep track of bookings and manage rentals.', 'HTML · CSS · JavaScript · MySQL'],
  ['ASEAN Nations Website', 'Web', 'This travel website is for people who want to explore Southeast Asia. Visitors can browse by country and learn about destinations before deciding where they’d like to go.', 'HTML · CSS · JavaScript'],
]
const games = [
  {
    id: 'vr-escape-room',
    title: 'VR Escape Room',
    video: './VR_GROUP_VIDEO.mp4',
    description: 'A multi-room Unity project built around hands-on puzzles. Players interact with objects, work out passcodes, and use portals to move between rooms.',
    details: [
      ['Hand interaction', 'Players handle objects directly using Unity’s XR Interaction Toolkit.'],
      ['Puzzle design', 'Object-ordering puzzles ask players to find the correct sequence, while passcodes give them a different kind of clue to solve.'],
      ['Room progression', 'Portals connect the rooms and mark the transition to the next set of puzzles.'],
    ],
    tools: 'Unity · C# · XR Interaction Toolkit',
  },
  {
    id: 'banana-cat',
    title: 'Banana Cat Action RPG',
    video: './CSCI356Group7_BananaCatGameVideoDemo.mp4',
    description: 'A 3D Unity action RPG with combat, potions, and enemy waves that get harder as the player progresses.',
    details: [
      ['Enemy navigation', 'Enemies use Unity’s NavMeshAgent to move through the level and detection logic to respond to the player.'],
      ['Combat animation', 'Attack animations are part of enemy combat behavior, alongside navigation and player detection.'],
      ['Wave progression', 'The game increases the challenge across waves, with potions available as a resource during combat.'],
    ],
    tools: 'Unity · C# · NavMeshAgent · Animator',
  },
]
const demoVideos = import.meta.glob('./*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
})
const education = [
  ['Graduate Certificate in Artificial Intelligence and Machine Learning', 'University of London', 'Apr 2026 – Sep 2026'],
  ['Bachelor of Computer Science (Game and Mobile Development)', 'University of Wollongong, SIM Campus, Singapore', 'Jan 2024 – Dec 2025'],
  ['Diploma of Information Technology', 'University of Wollongong, Wollongong Campus, Australia', 'Oct 2022 – Jun 2023'],
  ['Bachelor of Engineering (Honours) studies in Information Science Technology', 'University of Technology (Yatanarpon Cyber City), Myanmar', 'Dec 2016 – Jan 2020'],
]
const certificates = [
  ['AI For Everyone', 'DeepLearning.AI · Coursera', 'September 2020', 'Artificial Intelligence'],
  ['Introduction to Front-end Development with ReactJS', 'Coursera Project Network', 'September 2020', 'Frontend Development'],
  ['Programming for Everybody (Getting Started with Python)', 'University of Michigan · Coursera', 'September 2020', 'Programming'],
  ['Python Data Structures', 'University of Michigan · Coursera', 'November 2020', 'Programming'],
  ['Using Python to Access Web Data', 'University of Michigan · Coursera', 'November 2020', 'Web Data'],
  ['Using Databases with Python', 'University of Michigan · Coursera', 'November 2020', 'Database Development'],
  ['First Step Korean', 'Yonsei University · Coursera', 'September 2020', 'Language Learning'],
  ['StartSmart 2022', 'University of Wollongong', 'November 2022', 'Academic Development', 'Course Grade: 100%'],
]

const filters = ['All', 'Web', 'Games']
const contactLinks = [
  { label: 'Email', href: 'mailto:h.mayaung.mtla@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/May-byeiol' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/heinmayaung/' },
]
function Tags({ tools }) {
  return <ul className="tags">{tools.split(' · ').map(tool => <li key={tool}>{tool}</li>)}</ul>
}
function DemoVideo({ file, label }) {
const demo = demoVideos[file]
  if (!demo) return null
  return (
    <figure className="game-demo">
      <video controls playsInline preload="none" aria-label={label}>
        <source src={demo} type="video/mp4" />
        <a href={demo}>Download the demo video</a>
      </video>
      <figcaption>{label}</figcaption>
    </figure>
  )
}
const allCareDemos = [
  ['./FYP-25_S3-17_AllCarePhoneDemoVideo.mp4', 'AllCare mobile app demo'],
  ['./FYP-25_S3-17_AllCareWebsiteDemoVideo.mp4', 'AllCare website demo'],
].filter(([file]) => demoVideos[file])
function GameCaseStudy({ game }) {
  return (
    <article className="game-study" aria-labelledby={game.id}>
      <div className="game-copy">
        <p className="eyebrow">Unity game development</p>
        <h3 id={game.id}>{game.title}</h3>
        <p>{game.description}</p>
        <dl className="game-details">
          {game.details.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
        <Tags tools={game.tools} />
      </div>
      <DemoVideo file={game.video} label={game.title + ' gameplay demo'} />
    </article>
  )
}
export default function App() {
const [filter, setFilter] = useState('All')
const visibleProjects = filter === 'Games' ? [] : projects
const visibleGames = filter === 'Web' ? [] : games
  if (window.location.pathname.replace(/\/$/, '') === '/projects/allcare') {
    return <><AllCareDetails demos={allCareDemos} DemoVideo={DemoVideo} /><PortfolioChatbot emailHref={contactLinks.find(({ label }) => label === 'Email')?.href} /></>
  }
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="shell top">
        <a className="wordmark" href="#main"><img className="brand-logo" src="/logo1.png" alt="" /> Hein May Aung</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#certificates">Certificates</a>
          {contactLinks.length > 0 && <a href="#contact">Contact</a>}
        </nav>
      </header>
      <main id="main" className="shell" tabIndex={-1}>
        <section className="hero" aria-labelledby="intro">
          <p className="eyebrow">Software Developer / Computer Science Graduate</p>
          <h1 id="intro">Hi, I’m Hein May Aung.<br className="hero-break" /> <em>Software Developer.</em></h1>
          <p className="intro">I’m a Computer Science graduate who enjoys turning ideas into practical, user-focused software. My projects span web and mobile development, artificial intelligence and interactive games.</p>
        <div className="hero-actions">
          <a className="button" href="#work">Explore my projects <span aria-hidden="true">↘</span></a>
          <a className="button secondary-button" href="/HeinMayAung_Resume.pdf" download="HeinMayAung_Resume.pdf">Download CV <span aria-hidden="true">↓</span></a>
        </div>
        </section>
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Featured work</h2>
          <article className="feature">
            <div className="feature-copy">
              <p className="eyebrow">Final-year project / Web & mobile</p>
              <h3>AllCare</h3>
              <p>AllCare is a web and mobile platform designed to make everyday routines easier for older adults through a hands-free personal AI assistant and accessible digital tools.</p>
              <ul className="feature-list">
                <li>Reminders, schedules, and notifications for daily routines</li>
                <li>Community sharing and educational resources</li>
                <li>Authentication and access controls for sensitive information</li>
              </ul>
              <p>
                <strong>My contribution.</strong> I developed the full AllCare website
                in React, including the pages where visitors can explore the platform
                and ask questions through the chatbot. I also contributed to the
                Flutter mobile app.
              </p>
              <Tags tools="React · Flutter · Firebase · Firestore" />
              <a className="button ac-case-link" href="/projects/allcare">View project details <span aria-hidden="true">↗</span></a>
            </div>
            <figure className="feature-art">
              <div className="mockup" aria-hidden="true">
                <div className="mockup-brand"><span>+</span> AllCare</div>
                <div className="mockup-title">Today’s routine</div>
                <div className="mockup-row"><span>09:00</span> Morning reminder</div>
                <div className="mockup-row"><span>14:00</span> Afternoon walk</div>
                <div className="mockup-voice"><span>▂▅▇▆▃</span> Personal assistant</div>
              </div>
              <figcaption>AllCare concept preview</figcaption>
            </figure>
          </article>
          
          <div className="projects-head">
            <h2>Explore more projects</h2>
            <div className="filters" role="group" aria-label="Filter more projects">
              {filters.map(option => (
                <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>
              ))}
            </div>
          </div>
          <p className="visually-hidden" role="status">{visibleProjects.length + visibleGames.length} projects shown</p>
          {visibleGames.length > 0 && (
            <div className="game-studies">
              {visibleGames.map(game => <GameCaseStudy key={game.id} game={game} />)}
            </div>
          )}
          <div className="project-grid">
            {visibleProjects.map(([title, type, description, tools]) => (
              <article key={title} className="project" data-type={type}>
                <p className="eyebrow">{type === 'Games' ? 'Game development' : 'Web development'}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <Tags tools={tools} />
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="section-grid" aria-labelledby="about-title">
        <h2 id="about-title">About me</h2>
        <div className="about-content">
          <div className="about-copy">
            <p>
              My interest in technology began when I started coding at the age of 12 in Myanmar. That curiosity led me to study Computer Science, specializing in game and mobile development, followed by further studies in artificial intelligence and machine learning. I enjoy understanding how things work, collaborating with others and turning what I learn into software that addresses practical needs.
            </p>
            <p>
              Outside of coding, I enjoy reading, playing guitar, learning languages and playing games. These interests keep me curious and give me fresh perspectives when approaching new challenges.
            </p>
          </div>
          <img
className="about-photo"
src={aboutPhoto}
alt="Hein May Aung in graduation attire"
loading="lazy"
          />
        </div>
      </section>
        <Skills />
        <section id="education" className="section-grid" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <div className="timeline">
            {education.map(([degree, school, dates]) => (
              <article key={degree}>
                <p className="eyebrow">{dates}</p>
                <h3>{degree}</h3>
                <p>{school}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="certificates" className="certificates-section" aria-labelledby="certificates-title">
          <p className="eyebrow">Beyond the classroom</p>
          <h2 id="certificates-title">Certifications &amp; Continuous Learning</h2>
          <p className="certificates-intro">I enjoy learning beyond the classroom. These courses reflect my interest in programming, artificial intelligence, web development and languages.</p>
          <div className="certificates-grid">
            {certificates.map(([title, issuer, date, category, achievement]) => (
              <article className="certificate-card" key={title}>
                <svg className="certificate-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M8.2 12.6 7 22l5-3 5 3-1.2-9.4" />
                </svg>
                <span className="certificate-category">{category}</span>
                <h3>{title}</h3>
                <p className="certificate-issuer">{issuer}</p>
                <p className="certificate-date">{date}</p>
                {achievement && <span className="certificate-achievement">{achievement}</span>}
              </article>
            ))}
          </div>
        </section>
        <section className="section-grid" aria-labelledby="community-title">
          <h2 id="community-title">Community</h2>
          <div className="timeline">
            <article><h3>SIM ISO Buddy</h3><p>Took part in peer support activities and collaborative initiatives within the student community.</p></article>
            <article><h3>AIESEC Singapore Youth Speak Forum 2025</h3><p>Joined the Youth Speak Forum in Singapore and received a certificate of participation.</p></article>
          </div>
        </section>
        {contactLinks.length > 0 && (
        <section id="contact" className="section-grid" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <div>
          <p className="contact-intro">I’d love to connect with people working in software development, AI and technology. Feel free to reach out about opportunities, collaborations or my projects.</p>
          <ul className="contact-links" role="list">
            {contactLinks.map(({ label, href }) => (
              <li key={label}>
                <strong>{label}:</strong>{' '}
                <a href={href}>{label === 'Email' ? 'Send me an email' : `Connect on ${label}`}</a>
              </li>
            ))}
          </ul>
          </div>
        </section>
      )}
      </main>
            <footer className="shell footer">
        <span>Hein May Aung</span>
        <a href="#main">Back to top ↑</a>
      </footer>
      <PortfolioChatbot
emailHref={contactLinks.find(({ label }) => label === 'Email')?.href}
      />
    </>
  )
}
