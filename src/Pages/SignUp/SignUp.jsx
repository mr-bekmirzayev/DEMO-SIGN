import React from "react";
import "./signUp.css";

export default function SignUp() {
  return (
    <form className="SignForming">
      <div className="formInf display">
        <h1>Design with us Explore with us</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi lobortis maximus nunc, ac rhoncus odio congue quis. Sed ac semper orci, eu porttitor lacus. </p>

        <div className="formChildAction">
          <input placeholder="Enter your email address" type="text" />
          <button>Sign Up</button>
        </div>
      </div>
    </form>
  );
}
