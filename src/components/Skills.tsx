import { config } from "../config";
import "./styles/Skills.css";

const Skills = () => {
  const skills = config.skills;

  return (
    <section className="skills-section band" id="skills">
      <div className="skills-inner section-container">
        <div className="skills-content">
          <h3 className="skills-label reveal">Soft &amp; Hard Skills:</h3>
          <ul className="skills-tags reveal">
            {skills.list.map((skill, index) => (
              <li key={skill} className={`skills-tag skills-tag-${index % 3}`}>
                {skill}
              </li>
            ))}
          </ul>
          <h3 className="skills-label reveal">Languages:</h3>
          <ul className="skills-languages reveal">
            {skills.languages.map((language) => (
              <li key={language.name}>
                <span>{language.name}</span>
                <span aria-hidden="true">–</span>
                <span>{language.level}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="skills-photo reveal">
          <img
            src={skills.photo.src}
            alt={skills.photo.alt}
            loading="lazy"
            decoding="async"
          />
          <h2 className="skills-heading">
            my <em>skills</em>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Skills;
