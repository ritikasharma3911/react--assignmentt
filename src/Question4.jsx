import React, { useState } from "react";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import FallbackUI from "./components/FallbackUI";

function Question4() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [useInvalidUrl, setUseInvalidUrl] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      setUsers([]);

      const url = useInvalidUrl
        ? "https://jsonplaceholder.typicode.com/invalid-endpoint"
        : "https://jsonplaceholder.typicode.com/users";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Invalid API endpoint or server error");
      }

      const data = await response.json();
      setUsers(data);
    } catch (err) {
      if (err.message === "Failed to fetch") {
        setError("Network error. Please check your internet connection.");
      } else {
        setError(err.message || "Something went wrong while fetching data.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Question 4 - API Error Handling</h1>

      <div style={{ marginBottom: "15px" }}>
        <button onClick={fetchUsers}>Fetch Users</button>

        <button
          onClick={() => setUseInvalidUrl(!useInvalidUrl)}
          style={{ marginLeft: "10px" }}
        >
          {useInvalidUrl ? "Use Valid Endpoint" : "Use Invalid Endpoint"}
        </button>
      </div>

      {loading && <Loader />}

      {error && (
        <>
          <ErrorMessage message={error} />
          <FallbackUI onRetry={fetchUsers} />
        </>
      )}

      {!loading && !error && users.length > 0 && (
        <div>
          <h2>Users Data</h2>
          {users.map((user) => (
            <div
              key={user.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            >
              <h3>{user.name}</h3>
              <p>Email: {user.email}</p>
              <p>City: {user.address.city}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && users.length === 0 && (
        <p>No data loaded yet. Click "Fetch Users" to load data.</p>
      )}
    </div>
  );
}

export default Question4;