import React from 'react'
import './Skills.css'

const groups = [
  ['Programming', ['Python', 'Java', 'C#', 'JavaScript', 'Dart', 'SQL']],
  ['Web & mobile', ['React', 'Flutter', 'HTML', 'CSS', 'jQuery', 'Android development']],
  ['Backend & data', ['Spring Boot', 'J2EE', 'Firebase Authentication', 'Cloud Firestore', 'MySQL', 'PL/SQL']],
  ['AI & interactive development', ['AI & machine learning coursework', 'Chatbot development', 'Unity', 'XR Interaction Toolkit', 'NavMeshAgent', 'Animator']],
]

export default function Skills() {
  return (
    <section id="skills" className="section-grid" aria-labelledby="skills-title">
      <h2 id="skills-title">Technical skills</h2>
      <div className="skills-grid">
        {groups.map(([category, skills]) => (
          <article key={category} className="skill-card">
            <h3>{category}</h3>
            <ul className="tags">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
