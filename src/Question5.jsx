import React, { useState } from "react";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import SuccessData from "./components/SuccessData";

function Question5() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setStatus("loading");
      setError("");
      setUsers([]);

      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();
      setUsers(data);
      setStatus("success");
    } catch (err) {
      setError("Error fetching data");
      setStatus("error");
    }
  };

  const showErrorState = () => {
    setUsers([]);
    setError("This is a sample error state");
    setStatus("error");
  };

  const resetState = () => {
    setUsers([]);
    setError("");
    setStatus("idle");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Question 5 - Loading, Success, Error States</h1>

      <button onClick={fetchUsers}>Show Success State</button>
      <button onClick={showErrorState} style={{ marginLeft: "10px" }}>
        Show Error State
      </button>
      <button onClick={resetState} style={{ marginLeft: "10px" }}>
        Reset
      </button>

      <div style={{ marginTop: "20px" }}>
        {status === "idle" && <p>Click a button to test different states.</p>}
        {status === "loading" && <Loader />}
        {status === "error" && <ErrorMessage message={error} />}
        {status === "success" && <SuccessData users={users} />}
      </div>
    </div>
  );
}

export default Question5;