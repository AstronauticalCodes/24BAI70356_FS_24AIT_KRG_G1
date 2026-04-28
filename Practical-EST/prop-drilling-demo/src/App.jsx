import React from "react";
import Header from "./components/Header";

function App() {
  const username = "Abhinav 24BAI70356";

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>Prop Drilling Example</h1>
      <p>Username starts in App and is passed down to UserProfile.</p>

      <Header username={username} />
    </div>
  );
}

export default App;
