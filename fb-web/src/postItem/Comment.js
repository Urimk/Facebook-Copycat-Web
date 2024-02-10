import React, { useState } from 'react';

function CommentModal({ post, onClose }) {
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {

    setNewComment('');
  };

  return (
    <div
      className="comment-modal"
      style={{
        backgroundColor: "#fff",
        border: "1px solid #ccc",
        borderRadius: "20px",
        padding: "30px",
        width: "650px",
        height: "100vh",
        overflowY: "auto",
        margin: "5% auto",
        position: "fixed",
        zIndex: "999",
        left: "0",
        right: "0",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>Post</h2>
      <p style={{ fontSize: "1.2rem", marginBottom: "20px" }}>{post}</p>

      <div style={{ marginBottom: "20px" }}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          style={{
            width: "100%",
            marginBottom: "20px",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            resize: "none",
            fontSize: "1.2rem",
          }}
        ></textarea>
        <button
          onClick={handleAddComment}
          style={{
            backgroundColor: "#1877f2",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "15px 30px",
            cursor: "pointer",
            fontSize: "1.2rem",
            fontWeight: "bold",
          }}
        >
          Add Comment
        </button>
      </div>

      <button
        onClick={onClose}
        style={{
          backgroundColor: "#f0f2f5",
          color: "#1c1e21",
          border: "none",
          borderRadius: "10px",
          padding: "15px 30px",
          cursor: "pointer",
          fontSize: "1.2rem",
          fontWeight: "bold",
          display: "block",
          margin: "auto",
        }}
      >
        Close
      </button>
    </div>
  );
}

export default CommentModal;