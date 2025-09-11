"use client";

import Link from "next/link";
import {
  FaTimes,
  FaHome,
  FaBook,
  FaClipboardList,
  FaEnvelope,
  FaChalkboardTeacher,
  FaUsers,
  FaChartBar,
  FaUserGraduate,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";

export default function Sidebar({ isOpen, onClose }) {
  let isAdmin = false;

  // Decode JWT manually
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        isAdmin = payload.is_admin === true;
      } catch (err) {
        console.error("Invalid token:", err);
      }
    }
  }

  const dashboardLink = isAdmin ? "/admin-dashboard" : "/student-dashboard";

  return (
    <div
      className="position-fixed top-0 start-0 h-100 shadow"
      style={{
        width: "250px",
        zIndex: 1050,
        backgroundColor: "#1f2024",
        color: "#e0e0e0",
        transition: "transform 0.3s ease-in-out",
        transform: isOpen ? "translateX(0)" : "translateX(-100%)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center border-bottom p-3">
        <h5 className="fw-bold text-primary mb-0">StudyHub</h5>
        <button className="btn btn-sm btn-outline-light" onClick={onClose}>
          <FaTimes />
        </button>
      </div>

      <ul className="list-unstyled d-flex flex-column h-100 mb-0 mt-2">
        <li>
          <Link href="/" className="sidebar-link" onClick={onClose}>
            <FaHome /> Home
          </Link>
        </li>
        <li>
          <Link href="/courses" className="sidebar-link" onClick={onClose}>
            <FaBook /> Courses
          </Link>
        </li>
        <li>
          <Link href="/about" className="sidebar-link" onClick={onClose}>
            <FaClipboardList /> About
          </Link>
        </li>

        {/* Contact visible only for non-admin */}
        {!isAdmin && (
          <li>
            <Link href="/contact" className="sidebar-link" onClick={onClose}>
              <FaEnvelope /> Contact
            </Link>
          </li>
        )}

        {/* Dashboard */}
        <li>
          <Link
            href={dashboardLink}
            className={`sidebar-link ${isAdmin ? "admin-link" : ""}`}
            onClick={onClose}
          >
            <FaUserGraduate /> Dashboard
          </Link>
        </li>

        {/* Admin routes */}
        {isAdmin && (
          <>
            <li>
              <Link
                href="/courses-management"
                className="sidebar-link"
                onClick={onClose}
              >
                <FaChalkboardTeacher /> Manage Courses
              </Link>
            </li>
            <li>
              <Link
                href="/student-list"
                className="sidebar-link"
                onClick={onClose}
              >
                <FaUsers /> Student List
              </Link>
            </li>
            <li>
              <Link
                href="/enrollment-management"
                className="sidebar-link"
                onClick={onClose}
              >
                <FaBook /> Enrollments
              </Link>
            </li>
            <li>
              <Link
                href="/admin-dashboard"
                className="sidebar-link"
                onClick={onClose}
              >
                <FaChartBar /> Reports
              </Link>
            </li>
          </>
        )}

        {/* Non-admin student routes */}
        {!isAdmin && (
          <>
            <li>
              <Link
                href="/enrollment-management"
                className="sidebar-link"
                onClick={onClose}
              >
                <FaBook /> Enrollments
              </Link>
            </li>
            <li>
              <Link
                href="/enrollment-management"
                className="sidebar-link"
                onClick={onClose}
              >
                <FaChartBar /> Progress
              </Link>
            </li>
          </>
        )}

        {/* Auth links */}
        <li>
          <Link href="/login" className="sidebar-link" onClick={onClose}>
            <FaSignInAlt /> Login
          </Link>
        </li>
        <li>
          <Link href="/signup" className="sidebar-link" onClick={onClose}>
            <FaUserPlus /> Signup
          </Link>
        </li>
      </ul>

      <style jsx>{`
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          color: #e0e0e0;
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.3s ease;
          font-weight: 500;
          margin: 2px 0;
        }

        .sidebar-link:hover {
          background-color: #2c2f36;
          color: #0d6efd;
          transform: translateX(5px);
        }

        .sidebar-link.active {
          background-color: #0d6efd;
          color: white;
          font-weight: 600;
        }

        .admin-link {
          background-color: #4b5563;
          color: #fff;
        }
        .admin-link:hover {
          background-color: #6b7280;
          color: #fff;
        }
      `}</style>
    </div>
  );
}
