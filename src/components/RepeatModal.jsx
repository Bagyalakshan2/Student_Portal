import React, { useState } from "react";

export default function RepeatModal({ open, onClose, onAdd }) {
  const [subject, setSubject] = useState("");
  const [ecaOrEsa, setEcaOrEsa] = useState("");
  const [semester, setSemester] = useState("");
  const [lecturer, setLecturer] = useState("");

  if (!open) return null;
  const submit = (e) => {
    e.preventDefault();
    if (!subject) return;
    onAdd({ subject, ecaOrEsa, semester, lecturer });
    setSubject(""); setEcaOrEsa(""); setSemester(""); setLecturer("");
  };

  return (
    <div className="modal show" style={{display:"block", background:"rgba(0,0,0,0.4)"}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={submit}>
            <div className="modal-header">
              <h5 className="modal-title">Add Repeat Subject</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              <div className="mb-2"><label className="form-label">Subject</label><input className="form-control" value={subject} onChange={e=>setSubject(e.target.value)} required/></div>
              <div className="mb-2"><label className="form-label">ECA or ESA</label><input className="form-control" value={ecaOrEsa} onChange={e=>setEcaOrEsa(e.target.value)}/></div>
              <div className="mb-2"><label className="form-label">Semester</label><input className="form-control" value={semester} onChange={e=>setSemester(e.target.value)}/></div>
              <div className="mb-2"><label className="form-label">Lecturer</label><input className="form-control" value={lecturer} onChange={e=>setLecturer(e.target.value)}/></div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary">Add</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
