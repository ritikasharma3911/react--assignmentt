import React from "react";

function FallbackUI({ onRetry }) {
  return (
    <div
      style={{
        border: "1px solid #f5c2c7",
        backgroundColor: "#f8d7da",
        padding: "20px",
        borderRadius: "8px",
        marginTop: "20px",
      }}
    >
      <h2>Something went wrong</h2>
      <p>We could not load the data. Please try again.</p>
      <button onClick={onRetry}>Retry</button>
    </div>
  );
}

export default FallbackUI;