import React from "react";
import "./header.css"
import { IoMdSearch } from "react-icons/io";

export default function Header() {
  return (
    <header className=" display">
      <div className="greyDot"></div>
      <div className="headerActions">
        <input placeholder="Serach" type="text" />
        <select>
          <option>English (united States)</option>
        </select>
        <button className="logInBtn">Log In</button>
        <button className="signUpBtn">Sign Up</button>
        <IoMdSearch className="searchIcon" />
      </div>
    </header>
  );
}
