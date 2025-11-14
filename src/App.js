// src/App.jsx
import React, { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import { useApp } from "./context/AppContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./services/firebase";

export default function App() {
  const { user, setProfile } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      // load profile doc
      (async () => {
        const d = doc(db, "users", user.uid);
        const snap = await getDoc(d);
        if (snap.exists()) setProfile({ id: snap.id, ...snap.data() });
        navigate("/dashboard");
      })();
    } else {
      setProfile(null);
      navigate("/login");
    }
  // eslint-disable-next-line
  }, [user]);

  return (
    <>
      <Header />
      <div className="container container-app">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}
