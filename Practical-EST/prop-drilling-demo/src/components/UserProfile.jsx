import React from "react";

function UserProfile({ username }) {
  return (
    <div>
      <span>UserProfile: </span>
      <strong>{username}</strong>
    </div>
  );
}

export default UserProfile;
