"use client";

import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  // Decode token to get user id
  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));
          setUserId(payload.id);
        } catch (err) {
          console.error("Invalid token:", err);
        }
      }
    }
  }, []);

  // Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(
          "http://localhost:5555/api/students/get-active-courses",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (data.success) {
          setCourses(data.courses);
        } else {
          console.error("Failed to fetch courses:", data.message);
        }
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleEnrollClick = (course) => {
    setSelectedCourse(course);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCourse(null);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();

    if (!userId || !selectedCourse) return;

    const token = localStorage.getItem("authToken");

    try {
      const res = await fetch("http://localhost:5555/api/admin/enroll", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          student_id: userId,
          course_id: selectedCourse.id,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`Successfully enrolled in ${selectedCourse.title}`);
      } else {
        alert(`Enrollment failed: ${data.message}`);
      }
    } catch (err) {
      console.error("Enrollment error:", err);
      alert("Enrollment failed, please try again");
    } finally {
      handleCloseModal();
    }
  };

  return (
    <div className="bg-light min-vh-100">
      {/* Hero Section */}
      <div
        className="bg-primary text-white text-center py-5 mb-5"
        style={{
          backgroundImage: "url('/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold">Learn & Grow</h1>
          <p className="lead">Explore our courses and start your journey today</p>
          <a href="#courses-grid" className="btn btn-light btn-lg mt-3">
            Browse Courses
          </a>
        </div>
      </div>

      <div className="container py-5" id="courses-grid">
        <h2 className="mb-4 text-center fw-bold">Our Courses</h2>

        {loading ? (
          <p className="text-center">Loading courses...</p>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {courses.map((course) => (
              <div key={course.id} className="col">
                <div className="card h-100 shadow-sm rounded-4 overflow-hidden">
                  <img
                    src={course.image || `/fallback.jpg`}
                    className="card-img-top"
                    alt={course.title}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-primary mb-2">{course.subject}</span>
                    <h5 className="card-title">{course.title}</h5>
                    <p className="card-text text-muted flex-grow-1">{course.description}</p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <h6 className="fw-bold text-primary">
                        LKR {parseFloat(course.price).toLocaleString()}
                      </h6>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleEnrollClick(course)}
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Payment Modal */}
        {modalOpen && selectedCourse && (
          <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Payment for {selectedCourse.title}</h5>
                  <button type="button" className="btn-close" onClick={handleCloseModal}></button>
                </div>
                <form onSubmit={handlePaymentSubmit}>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Card Number</label>
                      <input type="text" className="form-control" placeholder="1234 5678 9012 3456" required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Expiry Date</label>
                      <input type="text" className="form-control" placeholder="MM/YY" required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">CVV</label>
                      <input type="text" className="form-control" placeholder="123" required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Cardholder Name</label>
                      <input type="text" className="form-control" placeholder="Full Name" required />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Pay LKR {parseFloat(selectedCourse.price).toLocaleString()}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
