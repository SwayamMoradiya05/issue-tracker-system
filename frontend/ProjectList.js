import React, { useEffect, useState } from "react";
import IssueList from "./IssueList";

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/projects")
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  return (
    <div>
      <h3>Projects</h3>
      {projects.map(p => (
        <div key={p.id} onClick={() => setSelected(p.id)}>
          <b>{p.name}</b> - {p.description}
        </div>
      ))}

      {selected && <IssueList projectId={selected} />}
    </div>
  );
}

export default ProjectList;