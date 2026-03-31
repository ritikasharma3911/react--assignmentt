import React from "react";

function PostForm({
  title,
  body,
  setTitle,
  setBody,
  handleSubmit,
  isEditing,
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>{isEditing ? "Update Post" : "Create Post"}</h2>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <textarea
        placeholder="Enter body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows="4"
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button onClick={handleSubmit}>
        {isEditing ? "Update Post" : "Add Post"}
      </button>
    </div>
  );
}

export default PostForm;