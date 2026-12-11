import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    if (password !== confirmPass) {
      console.log("passwords does not match");
      setError("Password does not match");
      return;
    }
    const response = await fetch("http://localhost:3001/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        email,
        password,
        confirmPass,
        name,
        mobile_number: number,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      console.log("failed", data.error);
      setError("This email has been used");
      return;
    } else {
      console.log("Success", data, navigate("/login"));
      setError("");
    }
  }
  return (
    <>
      <form onSubmit={handleRegister}>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <h1>this is the sign up page</h1>
        <input
          placeholder="Name"
          type="Text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></input>
        <input
          placeholder="Mobile (optional)"
          type="tel"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        ></input>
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
        <input
          placeholder="Confirm Password"
          type="password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        ></input>
        <button type="submit">register</button>
      </form>
    </>
  );
}

export default Register;
