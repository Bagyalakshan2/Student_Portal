import React from "react";
import { useApp } from "../context/AppContext";

export default function Profile() {
  const { profile } = useApp();
  if (!profile) return <div className="card p-4">Loading...</div>;

  return (
    <div className="card card-rounded p-3">
      <h4>Current Subjects</h4>
      <div className="row">
        {(profile.currentSubjects || []).map((s,i)=>(
          <div key={i} className="col-md-6 mb-2">
            <div className="p-3 bg-light rounded">
              <div className="fw-semibold">{s.code} — {s.name}</div>
              <div className="small-muted">Lecturer: {s.lecturer}</div>
              <div className="mt-2">{s.notes || "No notes"}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
