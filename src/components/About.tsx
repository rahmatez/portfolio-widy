import { config } from "../config";
import "./styles/About.css";

const About = () => {
  return (
    <section className="about-section section-container" id="about">
      <div className="about-portrait reveal">
        <div className="about-portrait-glow" aria-hidden="true"></div>
        <img
          src={config.developer.portrait}
          alt={config.developer.fullName}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="about-me">
        <div>
          <h3 className="title">{config.about.title}</h3>
        </div>
        <h2 className="section-heading about-heading">{config.about.heading}</h2>
        <div>
          <p className="para">{config.about.description}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
