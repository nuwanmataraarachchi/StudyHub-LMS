"use client";

import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  FaBook,
  FaUserGraduate,
  FaPlus,
  FaEye,
  FaEdit,
  FaBell,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import Link from "next/link";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AdminDashboard() {
  const [courses] = useState([
    { id: 1, title: "Mathematics 101", enrolled: 35 },
    { id: 2, title: "Physics Fundamentals", enrolled: 27 },
    { id: 3, title: "Computer Science Basics", enrolled: 40 },
  ]);

  const [msgCount, setMsgCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5555/api/admin/msg-count")
      .then((res) => res.json())
      .then((data) => setMsgCount(data.count || 0))
      .catch(() => setMsgCount(0));
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch("http://localhost:5555/api/admin/notifications");
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch {
      setNotifications([]);
    }
  };

  const handleOpenModal = async () => {
    setShowModal(true);
    await fetchNotifications();

    // reset unread count
    try {
      await fetch("http://localhost:5555/api/admin/msg-count-reset", {
        method: "POST",
      });
      setMsgCount(0);
    } catch (err) {
      console.error("Failed to reset msg count", err);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  // Bar chart data
  const studentsChartData = {
    labels: courses.map((c) => c.title),
    datasets: [
      {
        label: "Enrolled Students",
        data: courses.map((c) => c.enrolled),
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const studentsChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Students Enrolled per Course" },
    },
  };

  const revenueChartData = {
    labels: courses.map((c) => c.title),
    datasets: [
      {
        label: "Revenue ($)",
        data: courses.map((c) => c.enrolled * 50),
        backgroundColor: "rgba(255, 159, 64, 0.7)",
        borderColor: "rgba(255, 159, 64, 1)",
        borderWidth: 1,
      },
    ],
  };

  const revenueChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Revenue per Course" },
    },
  };

  return (
    <div className="container my-5">
      {/* Top Panel */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Admin Dashboard</h2>
        <div className="position-relative">
          <button
            className="btn btn-light position-relative"
            onClick={handleOpenModal}
          >
            <FaBell size={22} />
            {msgCount > 0 && (
              <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">
                {msgCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="mb-5">
        <hr className="mb-4" />
        <h4 className="mb-4 text-dark">Statistics</h4>
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card p-3 shadow-sm">
              <h6 className="fw-bold mb-3">Students Enrolled per Course</h6>
              <Bar data={studentsChartData} options={studentsChartOptions} />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="card p-3 shadow-sm">
              <h6 className="fw-bold mb-3">Revenue per Course</h6>
              <Bar data={revenueChartData} options={revenueChartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Separated */}
      <div className="mb-5">
        <hr className="mb-4" />

        {/* Course Management */}
        <h4 className="mb-3 text-dark">Course Management</h4>
        <div className="row g-4 mb-4">
          <div className="col-lg-3 col-md-6">
            <Link href="/courses-management" className="dashboard-card">
              <FaPlus size={30} className="mb-2" />
              <h6>Add Course</h6>
            </Link>
          </div>
          <div className="col-lg-3 col-md-6">
            <Link href="/courses" className="dashboard-card">
              <FaEye size={30} className="mb-2" />
              <h6>View Courses</h6>
            </Link>
          </div>
          <div className="col-lg-3 col-md-6">
            <Link href="/courses-management" className="dashboard-card">
              <FaEdit size={30} className="mb-2" />
              <h6>Update Courses</h6>
            </Link>
          </div>
        </div>

        {/* Student Management */}
        <h4 className="mb-3 text-dark">Student Management</h4>
        <div className="row g-4 mb-4">
          <div className="col-lg-3 col-md-6">
            <Link href="/student-list" className="dashboard-card">
              <FaUserGraduate size={30} className="mb-2" />
              <h6>View Users</h6>
            </Link>
          </div>
        </div>

        {/* Enrollment Management */}
        <h4 className="mb-3 text-dark">Enrollment Management</h4>
        <div className="row g-4 mb-4">
          <div className="col-lg-3 col-md-6">
            <Link href="/enrollment-management" className="dashboard-card">
              <FaBook size={30} className="mb-2" />
              <h6>View Enrollments</h6>
            </Link>
          </div>
        </div>
      </div>

      {/* Notification Modal */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Notifications</h5>
                <button className="btn-close" onClick={handleCloseModal}></button>
              </div>
              <div className="modal-body">
                {notifications.length > 0 ? (
                  <ul className="list-group">
                    {notifications.map((note) => (
                      <li
                        key={note.id}
                        className="list-group-item"
                        onClick={() => toggleExpand(note.id)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <span>
                            <strong>{note.name}</strong> ({note.email})
                          </span>
                          {expanded === note.id ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expanded === note.id && (
                          <div className="mt-3">
                            <p>
                              <strong>Subject:</strong> {note.subject}
                            </p>
                            <p>
                              <strong>Message:</strong> {note.message}
                            </p>
                            <small className="text-muted">
                              {new Date(note.created_at).toLocaleString()}
                            </small>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted text-center">No notifications.</p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .dashboard-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          border-radius: 14px;
          border: 1px solid #e0e0e0;
          background-color: #fff;
          cursor: pointer;
          font-weight: 500;
          text-align: center;
          transition: all 0.3s ease;
          height: 130px;
          text-decoration: none;
          color: #000;
        }

        .dashboard-card:hover {
          background: linear-gradient(135deg, #0d6efd, #007bff);
          color: #fff;
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          border-color: #0d6efd;
        }
      `}</style>
    </div>
  );
}
