import { config } from "../config";
import EntryList from "./EntryList";
import "./styles/Entries.css";

const Internship = () => {
  return (
    <section className="internship-section band" id="internship">
      <div className="section-container internship-inner">
        <h2 className="section-heading band-heading reveal">
          Internship <br /> Experience
        </h2>
        <EntryList entries={config.internships} />
      </div>
    </section>
  );
};

export default Internship;
