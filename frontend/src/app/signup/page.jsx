"use client";
import { useState } from "react";
import { FaUserGraduate, FaChalkboardTeacher, FaEnvelope, FaLock } from "react-icons/fa";

export default function SignupPage() {
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // map role → is_admin boolean
  const is_admin = role === "lecturer"; 

  try {
    const res = await fetch("http://localhost:5555/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, is_admin }), // ✅ FIX
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Signup failed");

    alert(`✅ Signup successful! Logged in as ${role}`);
    console.log("Token:", data.token);
    console.log("User:", data.user);

    localStorage.setItem("token", data.token);
  } catch (err) {
    alert("❌ " + err.message);
  }
};


  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-lg border-0 rounded-4" style={{ maxWidth: "500px", width: "100%" }}>
        <div className="card-header bg-white border-0 text-center pt-4">
          <h3 className="fw-bold text-primary">Create Account</h3>
          <p className="text-muted small">Choose your role and fill in your details.</p>
        </div>

        {/* Role toggle */}
        <div className="d-flex justify-content-center gap-3 border-bottom pb-2">
          <button
            type="button"
            className={`btn ${role === "student" ? "btn-primary" : "btn-outline-primary"} rounded-pill px-4`}
            onClick={() => setRole("student")}
          >
            <FaUserGraduate className="me-2" /> Student
          </button>
          <button
            type="button"
            className={`btn ${role === "lecturer" ? "btn-primary" : "btn-outline-primary"} rounded-pill px-4`}
            onClick={() => setRole("lecturer")}
          >
            <FaChalkboardTeacher className="me-2" /> Admin / Lecturer
          </button>
        </div>

        {/* Form */}
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <div className="input-group">
                <span className="input-group-text"><FaEnvelope /></span>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <span className="input-group-text"><FaLock /></span>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text"><FaLock /></span>
                <input
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-100 rounded-pill">
              Sign up as {role === "student" ? "Student" : "Admin/Lecturer"}
            </button>
          </form>
        </div>

        <div className="card-footer text-center bg-white border-0 pb-4">
          <p className="small mb-0 text-muted">
            Already have an account?{" "}
            <a href="/login" className="text-primary text-decoration-none fw-semibold">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
