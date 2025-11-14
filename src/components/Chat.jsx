import React, { useEffect, useState } from "react";
import { collection, addDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";
import { useApp } from "../context/AppContext";

export default function Chat() {
  const { user } = useApp();
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const q = query(collection(db, "global", "chat", "messages"), orderBy("ts", "asc"));
    const unsub = onSnapshot(q, (snap) => {
      const arr = [];
      snap.forEach(s => arr.push({ id: s.id, ...s.data() }));
      setMsgs(arr);
    });
    return () => unsub();
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await addDoc(collection(db, "global", "chat", "messages"), {
      uid: user?.uid || "anon",
      name: user?.email || "guest",
      text: text.trim(),
      ts: new Date()
    });
    setText("");
  };

  return (
    <div>
      <h6>Group Chat</h6>
      <div style={{maxHeight:240, overflowY:"auto"}} className="border p-2 mb-2 bg-white">
        {msgs.map(m => (
          <div key={m.id} className="mb-1"><strong className="small-muted">{m.name}</strong>: {m.text}</div>
        ))}
      </div>
      <form onSubmit={send} className="d-flex gap-2">
        <input className="form-control" value={text} onChange={e=>setText(e.target.value)} placeholder="Message..." />
        <button className="btn btn-primary">Send</button>
      </form>
    </div>
  );
}
