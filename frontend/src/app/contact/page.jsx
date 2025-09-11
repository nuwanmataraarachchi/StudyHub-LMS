"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5555/api/students/contact-admin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setAlert({
          show: true,
          type: "success",
          message: "Your message has been sent successfully!",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setAlert({
          show: true,
          type: "danger",
          message:
            data.message ||
            "Oops! Something went wrong. Please try again later.",
        });
      }
    } catch (err) {
      console.error("Error sending message:", err);
      setAlert({
        show: true,
        type: "danger",
        message: "Network error! Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Contact Us</h2>
      <p className="text-center text-muted mb-5">
        Have questions or suggestions? Reach out to us and we’ll get back to
        you as soon as possible.
      </p>

      {alert.show && (
        <div
          className={`alert alert-${alert.type} alert-dismissible fade show`}
          role="alert"
        >
          {alert.message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setAlert({ ...alert, show: false })}
          ></button>
        </div>
      )}

      <div className="row justify-content-center">
        {/* Contact Form */}
        <div className="col-lg-6 col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email address"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject of your message"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here"
                    required
                  ></textarea>
                </div>
                <div className="d-grid mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="col-lg-4 col-md-6 mt-5 mt-lg-0">
          <div className="card shadow-sm border-0 p-4 h-100">
            <h5 className="fw-bold mb-3">Get in Touch</h5>
            <p className="text-muted">You can also reach us through the following:</p>
            <ul className="list-unstyled">
              <li className="mb-2">
                <strong>Email:</strong> support@studyhub.com
              </li>
              <li className="mb-2">
                <strong>Phone:</strong> +1 234 567 890
              </li>
              <li className="mb-2">
                <strong>Address:</strong> 123 LMS Street, City, Country
              </li>
            </ul>
            <hr />
            <h6 className="fw-bold">Follow Us</h6>
            <div className="d-flex gap-3 mt-2">
              <a
                href="#"
                className="btn btn-outline-primary btn-sm rounded-circle"
              >
                F
              </a>
              <a
                href="#"
                className="btn btn-outline-info btn-sm rounded-circle"
              >
                T
              </a>
              <a
                href="#"
                className="btn btn-outline-danger btn-sm rounded-circle"
              >
                Y
              </a>
            </div>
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
        .btn-primary:hover {
          background-color: #0b5ed7;
          border-color: #0a58ca;
        }
        .btn-outline-primary:hover {
          background-color: #0d6efd;
          color: #fff;
          border-color: #0d6efd;
        }
        .btn-outline-info:hover {
          background-color: #0dcaf0;
          color: #fff;
          border-color: #0dcaf0;
        }
        .btn-outline-danger:hover {
          background-color: #dc3545;
          color: #fff;
          border-color: #dc3545;
        }
      `}</style>
    </div>
  );
}
