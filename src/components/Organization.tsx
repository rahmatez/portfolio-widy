import { config } from "../config";
import EntryExplorer from "./EntryExplorer";
import "./styles/Entries.css";
import "./styles/Organization.css";

const Organization = () => {
  return (
    <section className="organization-section section-container" id="organization">
      <h2 className="section-heading reveal">
        Organizational <br /> Experiences
      </h2>
      <EntryExplorer
        entries={config.organizations}
        label="Organizational experiences"
        id="org"
        layout="tabs"
      />
    </section>
  );
};

export default Organization;
