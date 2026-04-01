import React, { useEffect, useState } from "react";

function IssueList({ projectId }) {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/projects/${projectId}/issues`)
      .then(res => res.json())
      .then(data => setIssues(data));
  }, [projectId]);

  return (
    <div>
      <h3>Issues</h3>
      {issues.map(i => (
        <div key={i.id}>
          {i.title} - {i.status} ({i.priority})
        </div>
      ))}
    </div>
  );
}

export default IssueList;