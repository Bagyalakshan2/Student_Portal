import React, { useEffect, useState } from "react";
import { collection, addDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";

export default function Notifications() {
  const [notes, setNotes] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "notifications"), orderBy("ts", "desc"));
    const unsub = onSnapshot(q, snap => {
      const arr=[]; snap.forEach(s=>arr.push(s.data())); setNotes(arr);
    });
    return ()=>unsub();
  }, []);

  const addDemo = async () => {
    await addDoc(collection(db, "notifications"), { title: "New assignment", body: "Submit by Friday", ts: new Date() });
  };

  return (
    <div className="card card-rounded p-3 mb-3">
      <h6>Notifications</h6>
      <ul className="list-group mb-2">
        {notes.length===0 && <li className="list-group-item small-muted">No notifications</li>}
        {notes.map((n,i)=> <li key={i} className="list-group-item">{n.title} — {n.body}</li>)}
      </ul>
      <button className="btn btn-sm btn-outline-secondary" onClick={addDemo}>Add demo notification</button>
    </div>
  );
}
