import React from "react";
import Icon from "./Icon";

function Header({ username }) {
  return (
    <header>
      <strong>Header</strong>

      <Icon username={username} />
    </header>
  );
}

export default Header;
