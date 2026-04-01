import React, { useEffect, useState } from "react";

function IssueDetail({ issueId }) {
  const [issue, setIssue] = useState(null);
  const [comments, setComments] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/issues/${issueId}`)
      .then(res => res.json())
      .then(data => setIssue(data));

    fetch(`http://127.0.0.1:8000/issues/${issueId}/comments`)
      .then(res => res.json())
      .then(data => setComments(data));
  }, [issueId]);


  const addComment = () => {
    fetch(`http://127.0.0.1:8000/issues/${issueId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_id: 1,   // static user (simple approach)
        message: message
      })
    })
    .then(res => res.json())
    .then(data => {
      setComments([...comments, data]);
      setMessage("");
    });
  };

  if (!issue) return <div>Loading...</div>;

  return (
    <div>
      <h3>Issue Detail</h3>

      <p><b>Title:</b> {issue.title}</p>
      <p><b>Description:</b> {issue.description}</p>
      <p><b>Status:</b> {issue.status}</p>
      <p><b>Priority:</b> {issue.priority}</p>
      <p><b>Assigned To:</b> {issue.assigned_to}</p>

      <h4>Comments</h4>
      {comments.map(c => (
        <div key={c.id}>
          {c.message}
        </div>
      ))}

      <input
        type="text"
        placeholder="Add comment"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={addComment}>Add</button>
    </div>
  );
}

export default IssueDetail;