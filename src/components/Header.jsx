import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <span className="header-emoji">📝</span>
          Cute Notes
        </h1>
        <p className="header-subtitle">Your adorable note-taking companion</p>
      </div>
    </header>
  );
};

export default Header;
