import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function Marks() {
  const { profile } = useApp();
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    if (!profile) return;
    const docRef = doc(db, "users", profile.id, "meta", "marks");
    const unsub = onSnapshot(docRef, (snap) => {
      if (snap.exists()) setMarks(snap.data().list || []);
      else setMarks([]);
    });
    return () => unsub();
  }, [profile]);

  const addDemo = async () => {
    if (!profile) return;
    const docRef = doc(db, "users", profile.id, "meta", "marks");
    const newMarks = [...marks, { subject: "ICT101", grade: 75 }];
    await setDoc(docRef, { list: newMarks }, { merge: true });
  };

  const calcGpa = () => {
    if (!marks.length) return "-";
    const avg = marks.reduce((s,m)=>s+m.grade,0)/marks.length;
    return (avg/20).toFixed(2); // naive conversion
  };

  return (
    <div className="card card-rounded p-3 mb-3">
      <h6>Marks</h6>
      <div className="small-muted">GPA (estimated): {calcGpa()}</div>
      <ul className="list-group my-2">
        {marks.length===0 && <li className="list-group-item small-muted">No marks yet</li>}
        {marks.map((m,i)=> <li className="list-group-item" key={i}>{m.subject} — {m.grade}</li>)}
      </ul>
      <button className="btn btn-sm btn-outline-primary" onClick={addDemo}>Add demo mark</button>
    </div>
  );
}
