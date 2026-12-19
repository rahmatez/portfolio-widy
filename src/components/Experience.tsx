import { config } from "../config";
import EntryList from "./EntryList";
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
      <EntryList entries={config.experiences} numbered />
    </section>
  );
};

export default Experience;
