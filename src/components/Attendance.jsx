import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db, timestamp } from "../services/firebase";

export default function Attendance() {
  const { profile } = useApp();
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!profile) return;
    const docRef = doc(db, "users", profile.id, "attendance", "summary");
    const unsub = onSnapshot(docRef, (snap) => {
      if (snap.exists()) setData(snap.data().records || []);
      else setData([]);
    }, (e)=>{});
    return () => unsub();
  }, [profile]);

  const markPresent = async () => {
    if (!profile) return;
    const docRef = doc(db, "users", profile.id, "attendance", "summary");
    const now = new Date().toISOString().slice(0,10);
    // naive: append a record
await setDoc(doc(db, "users", profile.id, "attendance", "summary"), {
  records: [{ date: now, status: "present", ts: timestamp() }]
}, { merge: true });
  };

  return (
    <div className="card card-rounded p-3 mb-3">
      <h6>Attendance</h6>
      <div className="small-muted">Recent</div>
      <ul className="list-group my-2">
        {data.length===0 && <li className="list-group-item small-muted">No attendance records</li>}
        {data.map((r,i)=>(
          <li key={i} className="list-group-item">{r.date} — {r.status}</li>
        ))}
      </ul>
      <button className="btn btn-sm btn-outline-success" onClick={markPresent}>Mark Present (demo)</button>
    </div>
  );
}
