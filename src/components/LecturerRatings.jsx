import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { collection, addDoc, query, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";

export default function LecturerRatings() {
  const [rating, setRating] = useState(5);
  const [list, setList] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "ratings"));
    const unsub = onSnapshot(q, (snap) => {
      const arr = []; snap.forEach(s => arr.push(s.data()));
      setList(arr);
    });
    return () => unsub();
  }, []);

  const submit = async () => {
    await addDoc(collection(db, "ratings"), { lecturer: "Dr. Silva", stars: rating, ts: new Date() });
  };

  const avg = list.length ? (list.reduce((s,i)=>s+i.stars,0)/list.length).toFixed(1) : "-";

  return (
    <div className="card card-rounded p-3 mb-3">
      <h6>Lecturer Ratings (avg: {avg})</h6>
      <div className="d-flex align-items-center gap-2">
        <select className="form-select form-select-sm w-auto" value={rating} onChange={e=>setRating(Number(e.target.value))}>
          {[5,4,3,2,1].map(v=> <option key={v} value={v}>{v}★</option>)}
        </select>
        <button className="btn btn-sm btn-outline-primary" onClick={submit}>Rate</button>
      </div>
    </div>
  );
}
