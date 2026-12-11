import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";
function Login() {
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const [error, setError] = useState("");

  const { setUser } = useAuth();

  async function handleLogin(e) {
    e.preventDefault();
    const response = await fetch("http://localhost:3001/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();

    if (!response.ok) {
      console.log("failed", data.error);
      setError("Email or password is incorrect");
      return;
    } else {
      console.log("success");
      setUser(data);
      navigate("/");
      setError("");
    }
  }

  return (
    <>
      <form onSubmit={handleLogin}>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div>
          <h1>this is the login page</h1>
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></input>
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></input>
          <button type="submit">Login</button>
          <button onClick={() => navigate("/register")} type="button">
            Sign up
          </button>
        </div>
      </form>
    </>
  );
}

export default Login;
