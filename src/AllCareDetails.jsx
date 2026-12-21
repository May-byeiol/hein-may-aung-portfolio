import React from 'react'
import './AllCareDetails.css'

const features = [
  ['Public website', 'Visitors can explore services, pricing and membership options, find answers through FAQs and the chatbot, and learn about registration.'],
  ['Personal AI assistant', 'The project aims to support hands-free interaction, preferred languages or dialects, personalized suggestions and daily routines.'],
  ['Care coordination', 'The application scope includes medication and appointment reminders, linked caregiver accounts, activity reports and alerts.'],
  ['Community and learning', 'Experience sharing, educational activities and a points-based voucher redemption system encourage engagement and continuous learning.'],
  ['Consultations and shopping', 'The documented scope includes GP appointment booking, online consultations and access to medical products.'],
  ['Administration and privacy', 'Role-based access, account management, announcements and moderation are part of the platform design.'],
]
const architecture = [
  ['Web frontend', 'React · HTML · CSS · JavaScript', 'Component-based public website and visitor-facing information and support.'],
  ['Mobile frontend', 'Flutter · Dart', 'Cross-platform application for registered older adults and caregivers.'],
  ['Cloud services', 'Firebase Authentication · Cloud Functions', 'The documented backend design covers authentication, roles, reminders, AI integration and report generation.'],
  ['Data layer', 'Cloud Firestore', 'Structured user data, educational content, ratings and login history.'],
  ['AI layer', 'OpenAI · Firebase AI Logic', 'The proposed AI design supports conversational assistance, personalization and smart suggestions.'],
]
export default function AllCareDetails({ demos, DemoVideo }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="shell top">
        <a className="wordmark" href="/#main"><img className="brand-logo" src="/logo1.png" alt="" /> Hein May Aung</a>
        <nav aria-label="Case study navigation"><a href="/#work">All projects</a><a href="/#contact">Contact</a></nav>
      </header>
      <main id="main" className="shell ac-page" tabIndex={-1}>
        <a className="ac-back" href="/#work">← Back to projects</a>
        <div className="ac-hero">
          <p className="eyebrow">Final-year project / Case study</p>
          <h1>AllCare</h1>
          <h2>AI-powered aged care platform</h2>
          <p>Making digital services more approachable for older adults and supporting caregivers through a connected web and mobile experience.</p>
          <div className="ac-meta"><div><span>Project type</span><strong>Academic team project</strong></div><div><span>My role</span><strong>Website developer</strong></div><div><span>Platforms</span><strong>Web &amp; mobile</strong></div></div>
          <a className="button" href="#ac-demos">Watch project demos ↓</a>
        </div>
        <nav className="ac-nav" aria-label="Case study sections"><a href="#ac-overview">Overview</a><a href="#ac-role">My contribution</a><a href="#ac-features">Features</a><a href="#ac-tech">Architecture</a><a href="#ac-demos">Demos</a></nav>
        <section id="ac-overview" className="ac-section"><p className="eyebrow">01 / Context</p><h2>Project overview</h2><p>AllCare was developed as a final-year team project to explore how artificial intelligence and accessible digital tools could support older adults and their caregivers. The project combines a public website with a mobile application for registered users.</p><div className="ac-grid"><article className="ac-card"><h3>The problem</h3><p>Older adults may find unfamiliar digital interfaces difficult to navigate, while caregivers must coordinate appointments, medication reminders and care information alongside their own responsibilities.</p></article><article className="ac-card"><h3>Our approach</h3><p>We designed a connected platform centered on a personal AI assistant, accessible information, routine management and social engagement. The goal was to simplify access to digital services and support care coordination.</p></article></div></section>
        <section id="ac-role" className="ac-section"><p className="eyebrow">02 / Individual contribution</p><h2>My role in the project</h2><div className="ac-card ac-role"><p>I developed the full AllCare public website using React, including the pages where prospective users can explore the platform and ask questions through the chatbot. I also contributed to the Flutter mobile application as part of the team.</p><h3>Website development focus</h3><ul><li>Developing the visitor-facing website and its React components.</li><li>Presenting platform services, membership information and user support in an approachable format.</li><li>Providing a chatbot interface for visitor questions.</li><li>Contributing to the wider web and mobile project alongside my teammates.</li></ul></div></section>
        <section id="ac-features" className="ac-section"><p className="eyebrow">03 / Product scope</p><h2>Key features</h2><p>The following describes the team's documented product scope, including planned capabilities; it is not a claim that every feature was fully implemented or clinically validated.</p><div className="ac-grid">{features.map(([title, description]) => <article className="ac-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>
        <section id="ac-tech" className="ac-section"><p className="eyebrow">04 / Technical design</p><h2>System architecture</h2><p>The project documentation describes a React website and Flutter application supported by Firebase services and an AI assistance layer.</p><div className="ac-architecture">{architecture.map(([title, stack, description]) => <article className="ac-card" key={title}><h3>{title}</h3><strong>{stack}</strong><p>{description}</p></article>)}</div></section>
        <section className="ac-section"><p className="eyebrow">05 / Design considerations</p><h2>Accessibility, research &amp; security</h2><p>Our research considered ElliQ, Care.coach, TELUS, LifePod and Mable to understand existing approaches to companionship, reminders and care coordination. The project identified clear navigation, multilingual interaction, multi-device support and role-based access as important design priorities. Privacy and Singapore PDPA requirements were also identified as constraints, rather than verified compliance claims.</p></section>
        <section id="ac-demos" className="ac-section"><p className="eyebrow">06 / Project demonstration</p><h2>See AllCare in action</h2>{demos.length ? <div className="allcare-demo-grid">{[...demos].reverse().map(([file, label]) => <DemoVideo key={file} file={file} label={label} />)}</div> : <p>Project videos are currently unavailable.</p>}</section>
        <section className="ac-section"><p className="eyebrow">07 / Reflection</p><h2>Project takeaways</h2><p>AllCare brought together component-based web development, cross-platform application development and AI-oriented product design. It illustrates the importance of considering accessibility, clear communication and privacy when building software for users with different needs.</p><a className="button" href="/#work">Explore more projects ↗</a></section>
      </main>
      <footer className="shell footer"><span>Hein May Aung</span><a href="#main">Back to top ↑</a></footer>
    </>
  )
}
