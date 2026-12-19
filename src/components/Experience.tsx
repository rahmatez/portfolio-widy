import { config } from "../config";
import EntryExplorer from "./EntryExplorer";
import "./styles/Entries.css";

const Experience = () => {
  return (
    <section className="experience-section section-container" id="experience">
      <div className="experience-head reveal">
        <h2 className="section-heading">Experiences</h2>
        <p className="experience-note">
          My journey <span>starts</span> from here
        </p>
      </div>
      <EntryExplorer
        entries={config.experiences}
        label="Experiences"
        id="xp"
        layout="index"
      />
    </section>
  );
};

export default Experience;
