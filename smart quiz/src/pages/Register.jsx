import { useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async (e) => {
    try {
      
   
    e.preventDefault();
    console.log("yes")

    await api.post("/register", { name, email, password });
    alert("Registered successfully!");
     } catch (error) {
      console.log(error)
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <form onSubmit={registerUser}>
        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Register</button>
      </form>

      <p>
        Already registered? <Link to="/">Login</Link>
      </p>
    </div>
  );
}
