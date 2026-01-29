import { useState } from "react";

const allowedUsers = ["akhil yadav", "lokesh yadav"];

function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (allowedUsers.includes(name.toLowerCase().trim())) {
      localStorage.setItem("loggedUser", name);
      onLogin();
    } else {
      setError("Access denied");
    }
  };

  return (
    <div className="login-card">
      <h2>Enter Username</h2>
      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleLogin}>Enter</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Login;
