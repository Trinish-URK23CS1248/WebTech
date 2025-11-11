import { useState } from "react";
import axios from "axios";

export default function Register({ onSwitch }) {
  const [form, setForm] = useState({ full_name:"", email:"", username:"", password:"", confirmPassword:"" });
  const [msg, setMsg] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    axios.post("http://localhost:7000/api/auth/register", form)
      .then(res => setMsg(res.data.message))
      .catch(err => setMsg(err.response?.data?.message || "Error"));
  };

  return (
    <div className="container mt-5 col-4">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        {["full_name","email","username","password","confirmPassword"].map(f => (
          <div className="mb-2" key={f}>
            <input type={f.includes("password")?"password":"text"}
                   name={f} value={form[f]} onChange={handleChange}
                   className="form-control" placeholder={f.replace("_"," ")} required/>
          </div>
        ))}
        <button className="btn btn-primary w-100">Register</button>
      </form>
      <p className="mt-2 text-success">{msg}</p>
      <p>Already have an account? <button onClick={onSwitch} className="btn btn-link">Login</button></p>
    </div>
  );
}
