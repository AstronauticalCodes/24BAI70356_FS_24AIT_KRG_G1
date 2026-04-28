import React from "react";
import UserProfile from "./UserProfile";

function Icon({ username }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <span style={{ fontSize: "20px" }} role="img" aria-label="user icon">
        👤
      </span>

      {/* Step 3: Icon passes username to UserProfile */}
      <UserProfile username={username} />
    </div>
  );
}

export default Icon;
