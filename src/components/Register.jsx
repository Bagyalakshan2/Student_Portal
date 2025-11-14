import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db, timestamp } from "../services/firebase";
import { doc, setDoc, collection, addDoc } from "firebase/firestore";
import RepeatModal from "./RepeatModal";

export default function Register() {
  const initial = {
    firstName: "", lastName: "", registerNumber: "", password: "",
    academicYear: "", age: "", gpa: "", faculty: "", department: "", currentSemester: "",
    repeats: [], timetable: [], upcoming: [], currentSubjects: []
  };
  const [step, setStep] = useState(1);
  const [data, setData] = useState(initial);
  const [creating, setCreating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [err, setErr] = useState("");

  const next = (e) => { e?.preventDefault(); setStep(2); };

  const addRepeat = (r) => setData(d => ({ ...d, repeats: [...d.repeats, r] }));

  const submitAll = async (e) => {
    e?.preventDefault();
    setErr("");
    setCreating(true);
    try {
      // Use registerNumber as part of pseudo-email since Firebase needs email
      const email = `${data.registerNumber}@uni.local`;
      const userCred = await createUserWithEmailAndPassword(auth, email, data.password);
      const uid = userCred.user.uid;
      // save profile to Firestore
      await setDoc(doc(db, "users", uid), {
        firstName: data.firstName,
        lastName: data.lastName,
        registerNumber: data.registerNumber,
        academicYear: data.academicYear,
        age: Number(data.age || 0),
        gpa: Number(data.gpa || 0),
        faculty: data.faculty,
        department: data.department,
        currentSemester: data.currentSemester,
        repeats: data.repeats,
        timetable: data.timetable,
        upcoming: data.upcoming,
        currentSubjects: data.currentSubjects,
        createdAt: timestamp()
      });
      // For each repeat, add to a subcollection (optional)
      const colRef = collection(db, "users", uid, "repeats");
      for (const r of data.repeats) {
        await addDoc(colRef, { ...r, createdAt: timestamp() });
      }
    } catch (error) {
      setErr(error.message);
      setCreating(false);
      return;
    }
    setCreating(false);
    // account created — user will be redirected by auth listener
  };

  return (
    <div className="card card-rounded p-4">
      <h3>Register (Step {step}/2)</h3>
      {step === 1 ? (
        <form onSubmit={next}>
          <div className="row">
            <div className="col-md-6 mb-2"><label className="form-label">First name</label><input className="form-control" value={data.firstName} onChange={e=>setData({...data, firstName:e.target.value})} required/></div>
            <div className="col-md-6 mb-2"><label className="form-label">Last name</label><input className="form-control" value={data.lastName} onChange={e=>setData({...data, lastName:e.target.value})} required/></div>
            <div className="col-md-6 mb-2"><label className="form-label">Register number</label><input className="form-control" value={data.registerNumber} onChange={e=>setData({...data, registerNumber:e.target.value})} required/></div>
            <div className="col-md-6 mb-2"><label className="form-label">Password</label><input type="password" className="form-control" value={data.password} onChange={e=>setData({...data, password:e.target.value})} required/></div>
            <div className="col-md-6 mb-2"><label className="form-label">Academic year</label><input className="form-control" value={data.academicYear} onChange={e=>setData({...data, academicYear:e.target.value})}/></div>
            <div className="col-md-2 mb-2"><label className="form-label">Age</label><input type="number" className="form-control" value={data.age} onChange={e=>setData({...data, age:e.target.value})}/></div>
            <div className="col-md-4 mb-2"><label className="form-label">GPA</label><input type="number" step="0.01" className="form-control" value={data.gpa} onChange={e=>setData({...data, gpa:e.target.value})}/></div>
            <div className="col-md-6 mb-2"><label className="form-label">Faculty</label><input className="form-control" value={data.faculty} onChange={e=>setData({...data, faculty:e.target.value})}/></div>
            <div className="col-md-6 mb-2"><label className="form-label">Department</label><input className="form-control" value={data.department} onChange={e=>setData({...data, department:e.target.value})}/></div>
            <div className="col-md-6 mb-2"><label className="form-label">Current Semester</label><input className="form-control" value={data.currentSemester} onChange={e=>setData({...data, currentSemester:e.target.value})}/></div>
          </div>
          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-primary">Next page</button>
          </div>
        </form>
      ) : (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5>Repeat Subjects</h5>
            <button className="btn btn-sm btn-outline-primary" onClick={()=>setShowModal(true)}>Add</button>
          </div>
          {data.repeats.length===0 && <div className="small-muted mb-3">No repeat subjects added yet.</div>}
          <ul className="list-group mb-3">
            {data.repeats.map((r, i)=>(
              <li key={i} className="list-group-item d-flex justify-content-between align-items-start">
                <div>
                  <div className="fw-semibold">{r.subject}</div>
                  <div className="small-muted">{r.ecaOrEsa} • {r.semester} • {r.lecturer}</div>
                </div>
                <button className="btn btn-sm btn-danger" onClick={()=>setData(d=>({...d, repeats:d.repeats.filter((_,idx)=>idx!==i)}))}>Remove</button>
              </li>
            ))}
          </ul>

          {err && <div className="alert alert-danger">{err}</div>}
          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={submitAll} disabled={creating}>{creating ? "Creating..." : "Submit"}</button>
            <button className="btn btn-outline-secondary" onClick={()=>setStep(1)}>Back</button>
          </div>

          <RepeatModal open={showModal} onClose={()=>setShowModal(false)} onAdd={(r)=>{ addRepeat(r); setShowModal(false); }} />
        </div>
      )}
    </div>
  );
}
