import { useEffect } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import { config } from "../config";
import "./MyWorks.css";

const MyWorks = () => {
  useEffect(() => {
    // The home page locks body scroll until its loader finishes.
    document.body.style.overflowY = "auto";
    window.scrollTo(0, 0);
    return () => {
      document.body.style.overflowY = "";
    };
  }, []);

  return (
    <div className="myworks-page">
      <div className="myworks-theme">
        <ThemeToggle />
      </div>
      <div className="myworks-header">
        <Link to="/" className="back-button">
          ← Back to Home
        </Link>
        <h1>
          All <span>Experience</span>
        </h1>
        <p>Internships, competitions, delegations, and publications</p>
      </div>

      <div className="myworks-grid">
        {config.projects.map((project, index) => (
          <article className="myworks-card" key={project.id}>
            <div className="myworks-card-number">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div className="myworks-card-image">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="myworks-card-info">
              <h3>{project.title}</h3>
              <p className="myworks-card-category">{project.category}</p>
              <p className="myworks-card-description">{project.description}</p>
              <p className="myworks-card-tech">{project.technologies}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default MyWorks;
