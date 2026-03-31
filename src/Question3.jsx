// import React, { useEffect, useState } from "react";
// import Loader from "./components/Loader";
// import ErrorMessage from "./components/ErrorMessage";
// import PostForm from "./components/PostForm";
// import PostListCrud from "./components/PostListCrud";

// function Question3() {
//   const [posts, setPosts] = useState([]);
//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   const fetchPosts = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         "https://jsonplaceholder.typicode.com/posts"
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch posts");
//       }

//       const data = await response.json();
//       setPosts(data.slice(0, 10));
//     } catch (err) {
//       setError("Error fetching posts");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!title || !body) {
//       alert("Please fill all fields");
//       return;
//     }

//     if (editId) {
//       await updatePost();
//     } else {
//       await createPost();
//     }
//   };

//   const createPost = async () => {
//     try {
//       const response = await fetch(
//         "https://jsonplaceholder.typicode.com/posts",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             title,
//             body,
//             userId: 1,
//           }),
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to create post");
//       }

//       const newPost = await response.json();

//       setPosts([{ ...newPost, id: Date.now() }, ...posts]);
//       setTitle("");
//       setBody("");
//     } catch (err) {
//       setError("Error creating post");
//     }
//   };

//   const handleEdit = (post) => {
//     setTitle(post.title);
//     setBody(post.body);
//     setEditId(post.id);
//   };

//   const updatePost = async () => {
//     try {
//       const response = await fetch(
//         `https://jsonplaceholder.typicode.com/posts/${editId}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             id: editId,
//             title,
//             body,
//             userId: 1,
//           }),
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to update post");
//       }

//       const updatedPost = await response.json();

//       const updatedPosts = posts.map((post) =>
//         post.id === editId ? { ...post, ...updatedPost } : post
//       );

//       setPosts(updatedPosts);
//       setTitle("");
//       setBody("");
//       setEditId(null);
//     } catch (err) {
//       setError("Error updating post");
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       const response = await fetch(
//         `https://jsonplaceholder.typicode.com/posts/${id}`,
//         {
//           method: "DELETE",
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to delete post");
//       }

//       const filteredPosts = posts.filter((post) => post.id !== id);
//       setPosts(filteredPosts);
//     } catch (err) {
//       setError("Error deleting post");
//     }
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h1>Question 3 - CRUD Operations</h1>

//       <PostForm
//         title={title}
//         body={body}
//         setTitle={setTitle}
//         setBody={setBody}
//         handleSubmit={handleSubmit}
//         isEditing={editId !== null}
//       />

//       {loading && <Loader />}
//       {error && <ErrorMessage message={error} />}

//       {!loading && !error && (
//         <PostListCrud
//           posts={posts}
//           handleEdit={handleEdit}
//           handleDelete={handleDelete}
//         />
//       )}
//     </div>
//   );
// }

// export default Question3;

import React, { useEffect, useState } from "react";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import PostForm from "./components/PostForm";
import PostListCrud from "./components/PostListCrud";

function Question3() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();
      setPosts(data.slice(0, 10));
    } catch (err) {
      setError("Error fetching posts");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!title || !body) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      await updatePost();
    } else {
      await createPost();
    }
  };

  const createPost = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            body,
            userId: 1,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      const newPost = await response.json();

      setPosts([{ ...newPost, id: Date.now() }, ...posts]);
      setTitle("");
      setBody("");
    } catch (err) {
      setError("Error creating post");
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setBody(post.body);
    setEditId(post.id);
  };

  const updatePost = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: editId,
            title,
            body,
            userId: 1,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      const updatedPost = await response.json();

      const updatedPosts = posts.map((post) =>
        post.id === editId ? { ...post, ...updatedPost } : post
      );

      setPosts(updatedPosts);
      setTitle("");
      setBody("");
      setEditId(null);
    } catch (err) {
      setError("Error updating post");
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      const filteredPosts = posts.filter((post) => post.id !== id);
      setPosts(filteredPosts);
    } catch (err) {
      setError("Error deleting post");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Question 3 - CRUD Operations</h1>

      <PostForm
        title={title}
        body={body}
        setTitle={setTitle}
        setBody={setBody}
        handleSubmit={handleSubmit}
        isEditing={editId !== null}
      />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <PostListCrud
          posts={posts}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default Question3;