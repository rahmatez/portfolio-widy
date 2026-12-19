import { config } from "../config";
import EntryExplorer from "./EntryExplorer";
import "./styles/Entries.css";

const Internship = () => {
  return (
    <section className="internship-section band" id="internship">
      <div className="section-container internship-inner">
        <h2 className="section-heading band-heading reveal">
          Internship <br /> Experience
        </h2>
        <EntryExplorer
          entries={config.internships}
          label="Internship experience"
          id="intern"
          layout="tabs"
        />
      </div>
    </section>
  );
};

export default Internship;
