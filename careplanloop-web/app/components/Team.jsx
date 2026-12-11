import React from "react";


const people = [
  {
    "name": "Maribel Arce",
    "role": "Care Operations Lead",
    "bio": "Maps follow-up across coordinators, patients, and clinical reviewers so work keeps an owner between visits.",
    "image": "/team-portraits/maribel-arce.jpg"
  },
  {
    "name": "Desmond Avery",
    "role": "Clinical Workflow Lead",
    "bio": "Defines where coordinators can document a touchpoint and where the care team needs to review or decide.",
    "image": "/team-portraits/desmond-avery.jpg"
  },
  {
    "name": "Rowan Whitcomb",
    "role": "Product Design Lead",
    "bio": "Designs the month view, with the next action and its owner visible from the same record.",
    "image": "/team-portraits/rowan-whitcomb.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-careplanloop" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Denver, USA</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the CarePlanLoop team</Heading>
          <p>The perspectives behind CarePlanLoop’s work on chronic-care coordination and clinical review.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
