import "./styles/Landing.css";
import { config } from "../config";

const Landing = () => {
  const [firstLine, secondLine] = config.developer.nameLines;
  const [role, alternateRole] = config.developer.roles;

  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! I'm</h2>
          <h1>
            <span className="name-line">{firstLine.toUpperCase()}</span>
            <span className="name-line">{secondLine.toUpperCase()}</span>
          </h1>
        </div>
        <div className="landing-info">
          <h3>A</h3>
          <h2 className="landing-info-h2">
            <div className="landing-h2-1">{role.top}</div>
            <div className="landing-h2-2">{alternateRole.top}</div>
          </h2>
          <h2>
            <div className="landing-h2-info">{role.bottom}</div>
            <div className="landing-h2-info-1">{alternateRole.bottom}</div>
          </h2>
        </div>
        <div className="mobile-photo">
          <img
            src={config.developer.portrait}
            alt={config.developer.fullName}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
};

export default Landing;
