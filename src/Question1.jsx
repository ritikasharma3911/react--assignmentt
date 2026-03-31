import React, { useEffect, useState } from "react";
import Loader from "./components/Loader";
import UserList from "./components/UserList";
import PostList from "./components/PostList";

function Question1() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState("users");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData("users");
  }, []);

  const fetchData = async (dataType) => {
    try {
      setLoading(true);
      setError("");

      const url =
        dataType === "users"
          ? "https://jsonplaceholder.typicode.com/users"
          : "https://jsonplaceholder.typicode.com/posts";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();

      if (dataType === "users") {
        setUsers(data);
      } else {
        setPosts(data);
      }

      setType(dataType);
    } catch (err) {
      setError("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Question 1 - Fetch API</h1>

      <button onClick={() => fetchData("users")}>Users</button>
      <button onClick={() => fetchData("posts")} style={{ marginLeft: "10px" }}>
        Posts
      </button>

      {loading && <Loader />}
      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {!loading && !error && type === "users" && (
        <UserList users={users} />
      )}

      {!loading && !error && type === "posts" && (
        <PostList posts={posts} />
      )}
    </div>
  );
}

export default Question1;