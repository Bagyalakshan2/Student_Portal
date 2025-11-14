import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { Link } from "react-router-dom";

export default function Login() {
  const [reg, setReg] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      // we use registerNumber-based email scheme: reg@example.com
      const email = `${reg}@uni.local`;
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="card card-rounded p-4">
      <h3>Login</h3>
      <p className="small-muted">Use your register number and password</p>
      <form onSubmit={submit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Register Number</label>
          <input className="form-control" value={reg} onChange={(e) => setReg(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {err && <div className="alert alert-danger">{err}</div>}
        <div className="d-flex gap-2">
          <button className="btn btn-primary">Login</button>
          <Link to="/register" className="btn btn-outline-secondary">Create account</Link>
        </div>
      </form>
    </div>
  );
}
