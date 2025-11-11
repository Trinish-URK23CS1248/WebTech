import { useState } from "react";
import axios from "axios";

export default function Login({ onLogin, onSwitch }) {
  const [form, setForm] = useState({ username:"", password:"" });
  const [msg, setMsg] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    axios.post("http://localhost:7000/api/auth/login", form)
      .then(res => {
        localStorage.setItem("token", res.data.token);
        setMsg(res.data.message);
        onLogin(); // navigate to dashboard
      })
      .catch(err => setMsg(err.response?.data?.message || "Error"));
  };

  return (
    <div className="container mt-5 col-4">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username or Email" className="form-control mb-2" onChange={handleChange} required/>
        <input name="password" type="password" placeholder="Password" className="form-control mb-2" onChange={handleChange} required/>
        <button className="btn btn-success w-100">Login</button>
      </form>
      <p className="mt-2 text-danger">{msg}</p>
      <p>New user? <button onClick={onSwitch} className="btn btn-link">Register</button></p>
    </div>
  );
}
