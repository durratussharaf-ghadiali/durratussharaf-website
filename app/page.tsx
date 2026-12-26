import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Areas from "./components/Areas";
import Header from "./components/Header";
import HeroFigure from "./components/HeroFigure";
import Reveal from "./components/Reveal";
import {
  about,
  activities,
  contact,
  credentials,
  education,
  research,
  roles,
  site,
  skills,
  visits,
} from "./content";

// Save her photo as public/photo.jpg (or .jpeg, .png, .webp) and it appears here.
const photo = ["photo.jpg", "photo.jpeg", "photo.png", "photo.webp"].find((file) =>
  existsSync(join(process.cwd(), "public", file)),
);

// The dial around the photo is a goniometer, the tool used to measure joint movement.
const ticks = Array.from({ length: 37 }, (_, i) => i * 5);

function Dial() {
  return (
    <svg className="dial" viewBox="-250 -250 500 260" aria-hidden="true">
      {ticks.map((deg) => {
        const long = deg % 30 === 0;
        return (
          <line
            key={deg}
            x1={-(long ? 222 : 230)}
            x2={-242}
            y1="0"
            y2="0"
            transform={`rotate(${deg})`}
            className={long ? "tick tick-long" : "tick"}
          />
        );
      })}
      <g className="dial-hand">
        <line x1="-208" x2="-248" y1="0" y2="0" />
      </g>
    </svg>
  );
}

const socials = [
  { label: "Instagram", url: contact.instagram },
  { label: "LinkedIn", url: contact.linkedin },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Header />
      <main id="top">
        <div className="wrap hero">
          <div className="hero-text">
            <h1>
              <span>{site.firstName}</span> <span>{site.lastName}</span>
            </h1>
            <p className="hero-role">{site.role}</p>
            <p className="hero-intro">{site.intro}</p>
            <div className="hero-actions">
              <a className="button" href="#contact">
                Get in touch
              </a>
              <a className="text-link" href="#experience">
                See my experience
              </a>
            </div>
          </div>
          <div className="portrait">
            <Dial />
            <div className="portrait-frame">
              {photo ? (
                <Image
                  src={`/${photo}`}
                  alt={`Portrait of ${site.name}`}
                  fill
                  preload
                  sizes="(max-width: 900px) 80vw, 420px"
                />
              ) : (
                <HeroFigure />
              )}
            </div>
          </div>
        </div>

        <section id="about" className="section">
          <div className="wrap">
            <h2 className="visually-hidden">About</h2>
            <Reveal>
              <p className="lead">{about.lead}</p>
            </Reveal>
            <Reveal className="about-pair">
              {[about.now, about.next].map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="treat" className="section dark">
          <div className="wrap">
            <div className="section-head">
              <h2>What I treat</h2>
              <p>Choose an area to see the conditions I work with and how I approach them.</p>
            </div>
            <Areas />
          </div>
        </section>

        <section id="experience" className="section">
          <div className="wrap">
            <h2>Experience</h2>
            <div className="roles">
              {roles.map((role) => (
                <Reveal key={role.place + role.title} className="role">
                  <div className="role-side">
                    <p className="role-period">{role.period}</p>
                    {role.note && <p className="role-note">{role.note}</p>}
                  </div>
                  <div className="role-main">
                    <h3>{role.title}</h3>
                    <p className="role-place">{role.place}</p>
                    <ul>
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="visits">
              <h3 className="visits-title">Clinical visits</h3>
              {visits.map((visit) => (
                <article key={visit.title}>
                  <h4>{visit.title}</h4>
                  <p className="role-place">{visit.place}</p>
                  <p>{visit.text}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section tint">
          <div className="wrap">
            <h2>Skills</h2>
            <dl className="skills">
              {skills.map((skill) => (
                <div key={skill.group}>
                  <dt>{skill.group}</dt>
                  <dd>
                    <ul>
                      {skill.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="education" className="section">
          <div className="wrap">
            <h2>Education and research</h2>
            <div className="study">
              <Reveal className="degree">
                <h3>{education.degree}</h3>
                <p className="role-place">{education.school}</p>
                <p className="degree-facts">
                  {education.date}. {education.gpa}.
                </p>
                <p>Courses included {education.courses}.</p>
              </Reveal>
              <Reveal className="research">
                <h3>{research.title}</h3>
                <p className="role-place">{research.date}</p>
                <p>{research.text}</p>
              </Reveal>
            </div>

            <Reveal className="credentials">
              <div>
                <h3>{credentials.registration.title}</h3>
                <p>{credentials.registration.body}</p>
                <p className="reg-number">
                  Registration number <strong>{credentials.registration.number}</strong>
                </p>
              </div>
              <div>
                <h3>Certified in</h3>
                <ul>
                  {credentials.certifications.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="activities">
              <h3 className="activities-title">Beyond the clinic</h3>
              <ul>
                {activities.map((a) => (
                  <li key={a.title}>
                    <p className="role-period">{a.kind}</p>
                    <div>
                      <h4>{a.title}</h4>
                      <p>{a.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="section dark contact">
          <div className="wrap">
            <h2>Get in touch</h2>
            <p className="contact-intro">
              For appointments, clinical work or academic enquiries, email is the best way to
              reach me.
            </p>
            <a className="contact-email" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <ul className="contact-social">
              {socials.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  ) : (
                    <span>
                      {s.label} <small>link coming soon</small>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="contact-foot">
              {site.name}, {site.role}
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
