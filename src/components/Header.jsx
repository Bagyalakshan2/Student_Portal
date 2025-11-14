import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

export default function Header() {
  const { user, profile } = useApp();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container container-app">
        <Link className="navbar-brand" to="/">Student Portal</Link>
        <div className="ms-auto d-flex align-items-center">
          {profile && <div className="me-3 small-muted">{profile.firstName} {profile.lastName}</div>}
          {user ? (
            <>
              <Link className="btn btn-outline-primary btn-sm me-2" to="/dashboard">Dashboard</Link>
              <button className="btn btn-outline-danger btn-sm" onClick={() => signOut(auth)}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-primary btn-sm me-2" to="/login">Login</Link>
              <Link className="btn btn-primary btn-sm" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
