import React from 'react';
import './project-cases.css';

const ProjectCases = ({ cases = [], title = 'Client Projects' }) => (
  <section className="project-cases">
    <div className="container">
      <h2 className="project-cases__title">{title}</h2>

      {cases.map(({ name, scope, text, url, logo, images, wideFirst, background, fit }) => (
        <article className="project-cases__item" key={name}>
          <div className="project-cases__header">
            <img className="project-cases__logo" src={logo} alt={`${name} logo`} loading="lazy" />
            <div>
              <p className="project-cases__scope">{scope}</p>
              <h3>{name}</h3>
              <p className="project-cases__text">{text}</p>
              <a href={url} target="_blank" rel="noreferrer" aria-label={`View ${name} on Papori's website`}>
                View on Papori’s website
              </a>
            </div>
          </div>

          <div
            className={`project-cases__images${wideFirst ? ' project-cases__images--wide-first' : ''}`}
          >
            {images.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`${name} project, ${index + 1} of ${images.length}`}
                loading="lazy"
                style={{ background, objectFit: fit }}
              />
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default ProjectCases;
