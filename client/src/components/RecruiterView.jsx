import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react';

export default function RecruiterView({ profile, projects, skills }) {
  return (
    <section className="recruiter-view shell" id="top">
      <div className="recruiter-intro">
        <div className="recruiter-kicker">
          <span className="eyebrow">A QUICK INTRODUCTION</span>
          <span className="recruiter-location"><MapPin size={13} /> {profile.location}</span>
        </div>
        <h1>
          Rohan Pathak<span>.</span>
        </h1>
        <p className="recruiter-role">FULL STACK DEVELOPER <i>·</i> AI ENTHUSIAST</p>
        <div className="recruiter-summary">
          <span className="eyebrow">PROFESSIONAL SUMMARY</span>
          <p>{profile.bio}</p>
        </div>
        <div className="recruiter-actions">
          <a className="recruiter-primary-action" href="/Rohan-Pathak-Resume.pdf" download="Rohan-Pathak-Resume.pdf">
            <Download size={15} /> DOWNLOAD RESUME
          </a>
          <a className="recruiter-secondary-action" href={`mailto:${profile.email}`}>
            <Mail size={15} /> GET IN TOUCH
          </a>
        </div>
      </div>

      <section className="recruiter-block recruiter-skills">
        <div className="recruiter-block-heading">
          <span className="eyebrow">01 / TECHNICAL SKILLS</span>
          <span className="recruiter-block-note">TOOLS I USE TO SHIP IDEAS</span>
        </div>
        <div className="recruiter-skill-groups">
          {skills.map((group) => (
            <div className="recruiter-skill-group" key={group.label}>
              <h2>{group.label}</h2>
              <div className="recruiter-skill-tags">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="recruiter-block recruiter-projects">
        <div className="recruiter-block-heading">
          <span className="eyebrow">02 / SELECTED PROJECTS</span>
          <span className="recruiter-block-note">A FEW THINGS I’VE BUILT</span>
        </div>
        <div className="recruiter-project-list">
          {projects.slice(0, 3).map((project) => (
            <article className="recruiter-project" key={project._id || project.name}>
              <span className="recruiter-project-number">{project.number}</span>
              <div className="recruiter-project-copy">
                <span className="eyebrow">{project.category}</span>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
                <div className="recruiter-project-stack">
                  {project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
              <div className="recruiter-project-links">
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE <ArrowUpRight size={14} /></a>}
                {project.link && <a href={project.link} target="_blank" rel="noreferrer">SOURCE <ArrowUpRight size={14} /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="recruiter-contact">
        <div>
          <span className="eyebrow">03 / CONTACT</span>
          <h2>Let’s build something useful.</h2>
          <p>Open to internships, opportunities, and thoughtful collaborations.</p>
        </div>
        <div className="recruiter-contact-links">
          <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email} <ArrowUpRight size={14} /></a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={16} /> {profile.phone} <ArrowUpRight size={14} /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
        </div>
      </section>
      <footer className="recruiter-footer">
        <span>ROHAN PATHAK · {profile.role.toUpperCase()}</span>
        <a href={profile.links.leetcode} target="_blank" rel="noreferrer">LEETCODE <ArrowUpRight size={12} /></a>
      </footer>
    </section>
  );
}
