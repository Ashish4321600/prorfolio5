import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./app.css";

export function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");
  const navigate = useNavigate();

  // Signup states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // Login states
  const [username, setUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Auto-fill login
  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");
    if (storedEmail) setUsername(storedEmail);
    if (storedPassword) setLoginPassword(storedPassword);
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();

    if (!name || !email || !signupPassword) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", signupPassword);

    alert("Signup successful");

    setActiveTab("login");
    setUsername(email);
    setLoginPassword(signupPassword);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");

    if (username === storedEmail && loginPassword === storedPassword) {
      navigate("/");
    } else {
      alert("Wrong details");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>{activeTab === "login" ? "Login" : "Sign Up"}</h2>

        {activeTab === "signup" && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={activeTab === "login" ? username : email}
          onChange={(e) =>
            activeTab === "login"
              ? setUsername(e.target.value)
              : setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={activeTab === "login" ? loginPassword : signupPassword}
          onChange={(e) =>
            activeTab === "login"
              ? setLoginPassword(e.target.value)
              : setSignupPassword(e.target.value)
          }
        />

        <button onClick={activeTab === "login" ? handleLogin : handleSignup}>
          {activeTab === "login" ? "Login" : "Sign Up"}
        </button>

        <p
          onClick={() =>
            setActiveTab(activeTab === "login" ? "signup" : "login")
          }
        >
          {activeTab === "login"
            ? "Create new account"
            : "Already have account?"}
        </p>
      </div>
    </div>
  );
}
