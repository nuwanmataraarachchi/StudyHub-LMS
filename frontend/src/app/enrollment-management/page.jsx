"use client";

import { useState, useEffect } from "react";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function EnrollmentList() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const token = localStorage.getItem("token"); // JWT stored on login
      if (!token) {
        router.push("/login");
        return;
      }

      const res = await fetch("http://localhost:5555/api/admin/enrollments", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        console.error("Unauthorized – redirecting to login");
        router.push("/login");
        return;
      }

      const data = await res.json();
      setEnrollments(data.enrollments || []);
    } catch (err) {
      console.error("Error fetching enrollments:", err);
      setEnrollments([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredEnrollments = enrollments.filter(
    (e) =>
      e.course_title.toLowerCase().includes(search.toLowerCase()) ||
      (e.student_name || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container my-5">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <button
          className="btn btn-outline-secondary d-flex align-items-center"
          onClick={() => router.back()}
        >
          <FaArrowLeft className="me-2" /> Back
        </button>
        <h2 className="text-center flex-grow-1 fw-bold">Enrollments</h2>
        <div style={{ width: "120px" }}></div> {/* Spacer for alignment */}
      </div>

      {/* Search */}
      <div className="mb-4 d-flex justify-content-center">
        <div className="input-group" style={{ maxWidth: "400px" }}>
          <span className="input-group-text bg-primary text-white">
            <FaSearch />
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search by course or student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <p className="text-center">Loading enrollments...</p>
      ) : filteredEnrollments.length === 0 ? (
        <p className="text-center text-muted">No enrollments found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover shadow-sm rounded">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Student Email</th>
                <th>Course Name</th>
                <th>Enrolled At</th>
              </tr>
            </thead>
            <tbody>
              {filteredEnrollments.map((enroll, index) => (
                <tr key={enroll.enrollment_id}>
                  <td>{index + 1}</td>
                  <td>{enroll.student_name || "N/A"}</td>
                  <td>{enroll.student_email}</td>
                  <td>{enroll.course_title}</td>
                  <td>
                    {new Date(enroll.created_at).toLocaleString("en-GB", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <style jsx>{`
        h2 {
          text-align: center;
        }
        .input-group {
          box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
          border-radius: 6px;
          overflow: hidden;
        }
        input {
          border-left: 0;
        }
        table {
          border-radius: 6px;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
