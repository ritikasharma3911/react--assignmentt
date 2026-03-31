import React from "react";

function PostListCrud({ posts, handleEdit, handleDelete }) {
  return (
    <div>
      <h2>Posts List</h2>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <button onClick={() => handleEdit(post)}>Edit</button>
          <button
            onClick={() => handleDelete(post.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default PostListCrud;