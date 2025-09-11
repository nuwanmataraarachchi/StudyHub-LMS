"use client";

import React, { useState } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

// Dummy data
const dummyCourses = [
  { id: 1, title: "React Basics", progress: 45, instructor: "John Doe" },
  { id: 2, title: "Advanced Node.js", progress: 20, instructor: "Jane Smith" },
  { id: 3, title: "Database Design", progress: 75, instructor: "Mike Johnson" },
];

const dummyMessages = [
  { id: 1, from: "Admin", message: "New course added: GraphQL Basics", time: "2h ago" },
  { id: 2, from: "Instructor", message: "Assignment deadline extended", time: "1d ago" },
  { id: 3, from: "Admin", message: "System maintenance scheduled for tomorrow", time: "3d ago" },
];

export default function StudentDashboard() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications] = useState(dummyMessages.length);

  return (
    <div className="container-fluid p-4 bg-light">
      {/* Header */}
      <header className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Welcome back, Nuwan!</h2>
          <p className="text-muted">Here’s what’s happening in your courses today.</p>
        </div>
        <div className="d-flex align-items-center gap-3">
          {/* Notifications */}
          <div className="position-relative">
            <button
              className="btn btn-outline-primary position-relative"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
            >
              <FaBell size={20} />
              {notifications > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {notifications}
                </span>
              )}
            </button>

            {/* Modal */}
            {notificationsOpen && (
              <div
                className="position-absolute end-0 mt-2 p-3 bg-white shadow rounded"
                style={{ width: "300px", zIndex: 1000 }}
              >
                <h6 className="fw-bold">Notifications</h6>
                <ul className="list-group list-group-flush mt-2">
                  {dummyMessages.map((msg) => (
                    <li
                      key={msg.id}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>{msg.from}:</strong> {msg.message}
                      </div>
                      <small className="text-muted">{msg.time}</small>
                    </li>
                  ))}
                </ul>
                <button
                  className="btn btn-sm btn-secondary mt-2 w-100"
                  onClick={() => setNotificationsOpen(false)}
                >
                  Close
                </button>
              </div>
            )}
          </div>

          {/* Profile */}
          <div>
            <FaUserCircle size={40} className="text-primary" />
          </div>
        </div>
      </header>

      {/* Enrolled Courses */}
      <section className="mb-5">
        <h4 className="mb-3">Your Enrolled Courses</h4>
        <div className="row">
          {dummyCourses.map((course) => (
            <div className="col-md-4 mb-3" key={course.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{course.title}</h5>
                  <p className="card-text text-muted">Instructor: {course.instructor}</p>
                  <div className="progress mb-2">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: `${course.progress}%` }}
                      aria-valuenow={course.progress}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      {course.progress}%
                    </div>
                  </div>
                  <button className="btn btn-primary w-100">Continue Learning</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
