import React from "react";
import { useApp } from "../context/AppContext";
import Attendance from "./Attendance";
import Marks from "./Marks";
import Chat from "./Chat";
import LecturerRatings from "./LecturerRatings";
import Notifications from "./Notifications";
import { Link } from "react-router-dom";


export default function Dashboard() {
  const { profile } = useApp();
  if (!profile) return <div className="card p-4">Loading...</div>;

  return (
    <div className="row g-3">
      <div className="col-12">
        <div className="card card-rounded p-3 d-flex justify-content-between align-items-center flex-wrap">
          <div>
            <h4 className="mb-0">{profile.firstName} {profile.lastName}</h4>
            <div className="small-muted">{profile.registerNumber} • {profile.department}</div>
          </div>
          <div className="text-end">
            <div className="small-muted">GPA</div>
            <div className="gpa-large">{profile.gpa?.toFixed(2) ?? "-"}</div>
          </div>
        </div>
      </div>

      <div className="col-md-8">
        <div className="card card-rounded p-3">
          <h5>Home</h5>
          <div className="row">
            <div className="col-sm-4 mb-2"><Link className="btn btn-outline-primary w-100" to="/profile">Current Subjects</Link></div>
            <div className="col-sm-4 mb-2"><Link className="btn btn-outline-primary w-100" to="/dashboard">Repeat Subjects</Link></div>
            <div className="col-sm-4 mb-2"><button className="btn btn-outline-secondary w-100">Resources</button></div>
          </div>

          <div className="mt-3">
            <h6>Timetable</h6>
            <table className="table table-sm">
              <thead><tr><th>Day</th><th>Time</th><th>Subject</th></tr></thead>
              <tbody>
                {(profile.timetable || []).map((t,i)=>(
                  <tr key={i}><td>{t.day}</td><td>{t.time}</td><td>{t.subject}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3">
            <h6>Upcoming</h6>
            <ul className="list-group">
              {(profile.upcoming || []).map((u,i)=>(
                <li key={i} className="list-group-item">{u.date} — {u.type} — {u.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card card-rounded p-3 mt-3">
          <Chat />
        </div>
      </div>

      <div className="col-md-4">
        <Attendance />
        <Marks />
        <LecturerRatings />
        <Notifications />
      </div>
    </div>
  );
}
