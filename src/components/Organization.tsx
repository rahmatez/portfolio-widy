import { config } from "../config";
import Gallery from "./Gallery";
import "./styles/Organization.css";

const Organization = () => {
  return (
    <section className="organization-section section-container" id="organization">
      <h2 className="section-heading reveal">
        Organizational <br /> Experiences
      </h2>
      <div className="organization-grid">
        {config.organizations.map((organization) => (
          <article className="organization-card reveal" key={organization.title}>
            <h3 className="organization-title">{organization.title}</h3>
            <Gallery photos={organization.photos} className="organization-photo" />
            <p className="organization-date">
              {organization.period}
              {organization.location && ` | ${organization.location}`}
            </p>
            <ul className="entry-points">
              {organization.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Organization;
