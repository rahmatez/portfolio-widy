import { useEffect } from "react";
import { MdArrowOutward } from "react-icons/md";
import { useLoading } from "../context/loadingContext";
import { config } from "../config";
import { setProgress } from "./utils/loadingProgress";
import "./styles/Landing.css";

const Landing = () => {
  const { setLoading } = useLoading();
  const { fullName, nameLines, role, tagline, cover, bio } = config.developer;
  const [firstLine, secondLine] = nameLines;

  // The desktop loader finishes once the cover photo is ready to paint.
  useEffect(() => {
    let active = true;
    const progress = setProgress(setLoading);
    const image = new Image();
    image.src = cover;
    const finish = () => {
      if (active) progress.loaded();
    };
    image.decode().then(finish, finish);
    return () => {
      active = false;
      progress.stop();
    };
  }, [setLoading, cover]);

  return (
    <section className="landing-section" id="landingDiv">
      <div className="landing-photo">
        <img src={cover} alt={fullName} decoding="async" />
      </div>
      <div className="landing-shade" aria-hidden="true"></div>

      <div className="landing-container">
        <div className="landing-intro">
          <p className="landing-hello">Hello! I'm</p>
          <h1>
            <span className="name-line">{firstLine.toUpperCase()}</span>
            <span className="name-line">{secondLine.toUpperCase()}</span>
          </h1>
        </div>

        <div className="landing-info">
          <p className="landing-role">
            <span className="landing-role-a">A</span>{" "}
            <span className="landing-role-text">{role}</span>
          </p>
          <p className="landing-tagline landing-fade">{tagline}</p>
          <a
            className="landing-link landing-fade"
            href={config.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="disable"
          >
            {config.contact.linkedinLabel} <MdArrowOutward />
          </a>
          <p className="landing-bio landing-fade">{bio}</p>
        </div>
      </div>
    </section>
  );
};

export default Landing;
