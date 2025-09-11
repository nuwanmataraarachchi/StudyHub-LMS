"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars } from "react-icons/fa";
import Sidebar from "./sidebar"; // 👈 import your Sidebar component

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Left side: Sidebar toggle + Logo */}
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-outline-secondary"
              onClick={() => setSidebarOpen(true)}
            >
              <FaBars />
            </button>
            <Link href="/" className="navbar-brand fw-bold text-primary">
              StudyHub
            </Link>
          </div>

          {/* Right side: Auth Links */}
          <div>
            <Link href="/login" className="btn btn-outline-primary me-2">
              Login
            </Link>
            <Link href="/signup" className="btn btn-primary">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Sidebar (separate component) */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}
