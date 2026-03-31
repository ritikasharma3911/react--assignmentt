import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import UserCards from "./components/UserCards";

function Question2() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      setUsers(response.data);
    } catch (err) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Question 2 - Axios API Fetch</h1>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && <UserCards users={users} />}
    </div>
  );
}

export default Question2;