import type { CSSProperties } from "react";
import { config } from "../config";
import "./styles/Skills.css";

// Each skill is a book on the shelf; heights and widths vary like a real row
// of books. The patterns repeat if the list grows.
const HEIGHTS = [92, 80, 100, 86, 74, 95, 88, 78, 84];
const WIDTHS = [64, 72, 60, 76, 58, 70, 80, 66, 62];
const COLORS = [0, 1, 2, 0, 2, 1, 0, 1, 2];

const Skills = () => {
  const skills = config.skills;

  return (
    <section className="skills-section band" id="skills">
      <div className="skills-inner section-container">
        <div className="skills-content">
          <h3 className="skills-label reveal">Soft &amp; Hard Skills:</h3>
          <ul className="skills-shelf reveal">
            {skills.list.map((skill, index) => {
              const i = index % HEIGHTS.length;
              const style = {
                "--h": `${HEIGHTS[i]}%`,
                "--w": `${WIDTHS[i]}px`,
              } as CSSProperties;
              return (
                <li
                  key={skill}
                  className={`spine spine-${COLORS[i]}`}
                  style={style}
                >
                  <span>{skill}</span>
                </li>
              );
            })}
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
