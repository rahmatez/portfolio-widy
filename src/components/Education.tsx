import { config } from "../config";
import "./styles/Education.css";

const Education = () => {
  const education = config.education;

  return (
    <section className="education-section section-container" id="education">
      <h2 className="section-heading education-heading reveal">Education</h2>
      <div className="education-grid">
        <div className="education-details">
          <div className="education-block reveal">
            <img
              className="education-circle"
              src={education.campusPhoto.src}
              alt={education.campusPhoto.alt}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>{education.school}</h3>
              <p className="education-meta">
                {education.period} | {education.location}
              </p>
              <p className="education-gpa">
                {education.gpa} - <em>{education.gpaNote}</em>
              </p>
            </div>
          </div>
          <div className="education-block reveal">
            <img
              className="education-circle"
              src={education.organizationPhoto.src}
              alt={education.organizationPhoto.alt}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>Organization</h3>
              <ul className="entry-points">
                {education.organizations.map((organization) => (
                  <li key={organization}>{organization}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="education-photo reveal">
          <div className="about-portrait-glow" aria-hidden="true"></div>
          <img
            src={education.photo.src}
            alt={education.photo.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
};

export default Education;
