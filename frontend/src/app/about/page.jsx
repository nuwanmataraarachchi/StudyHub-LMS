// frontend/src/app/about/page.jsx
"use client";

import React from "react";

export default function AboutPage() {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">About StudyHub</h2>
      <p className="text-center text-muted mb-5">
        StudyHub is a modern Learning Management System (LMS) designed to
        provide an interactive and efficient learning experience for students
        and educators.
      </p>

      {/* Mission & Vision */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card shadow-sm p-4 h-100 text-center">
            <h5 className="fw-bold mb-3">Our Mission</h5>
            <p className="text-muted">
              To empower learners worldwide by providing a flexible, easy-to-use
              platform for learning and growth.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow-sm p-4 h-100 text-center">
            <h5 className="fw-bold mb-3">Our Vision</h5>
            <p className="text-muted">
              To become the leading online education platform, bridging gaps
              between students and quality educators.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <h4 className="fw-bold mb-4 text-dark">Key Features</h4>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm p-4 h-100 text-center feature-card">
            <h6 className="fw-bold mb-2">Interactive Courses</h6>
            <p className="text-muted">
              Engaging courses with multimedia content and quizzes.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm p-4 h-100 text-center feature-card">
            <h6 className="fw-bold mb-2">Progress Tracking</h6>
            <p className="text-muted">
              Monitor student progress and performance easily.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm p-4 h-100 text-center feature-card">
            <h6 className="fw-bold mb-2">Admin Control</h6>
            <p className="text-muted">
              Full control for administrators to manage courses and users.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        h2 {
          font-size: 2.5rem;
        }
        .card {
          border-radius: 12px;
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}
