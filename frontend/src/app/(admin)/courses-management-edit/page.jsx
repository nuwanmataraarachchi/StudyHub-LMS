"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEdit, FaTrash, FaPlus, FaSearch } from "react-icons/fa";

const initialCourses = [
  {
    id: 1,
    title: "Mathematics 101",
    subject: "Math",
    chapters: [
      { id: 1, title: "Algebra", content: "Introduction to Algebra...", links: ["https://example.com"] },
      { id: 2, title: "Calculus", content: "Limits, derivatives, integrals...", links: [] },
    ],
  },
  {
    id: 2,
    title: "Physics Fundamentals",
    subject: "Science",
    chapters: [
      { id: 1, title: "Mechanics", content: "Newton's laws...", links: [] },
    ],
  },
];

export default function CoursesManagementEdit() {
  const router = useRouter();

  const [courses, setCourses] = useState(initialCourses);
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingChapter, setEditingChapter] = useState(null);
  const [currentCourseId, setCurrentCourseId] = useState(null);
  const [chapterData, setChapterData] = useState({ title: "", content: "", links: [] });
  const [filterText, setFilterText] = useState("");
  const [newCourseData, setNewCourseData] = useState({
    title: "",
    description: "",
    subject: "",
    price: "",
    status: "active",
    chapters: [],
  });
  const [error, setError] = useState("");

  const toggleCourse = (id) => setExpandedCourse(expandedCourse === id ? null : id);

  const openAddChapterModal = (courseId) => {
    setCurrentCourseId(courseId);
    setEditingChapter(null);
    setChapterData({ title: "", content: "", links: [] });
    setShowModal(true);
  };

  const openEditChapterModal = (courseId, chapter) => {
    setCurrentCourseId(courseId);
    setEditingChapter(chapter.id);
    setChapterData({ title: chapter.title, content: chapter.content, links: chapter.links });
    setShowModal(true);
  };

  // 🔹 Update chapters via backend for a specific course
  const handleModalSave = async () => {
    try {
      setError("");
      const token = localStorage.getItem("authToken");

      const course = courses.find((c) => c.id === currentCourseId);
      const updatedChapters = editingChapter
        ? course.chapters.map((ch) => (ch.id === editingChapter ? { ...ch, ...chapterData } : ch))
        : [...course.chapters, { id: Date.now(), ...chapterData }];

      const response = await fetch(
        `http://localhost:5555/api/admin/update-course-chapters/${currentCourseId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ chapters: updatedChapters }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCourses((prev) =>
          prev.map((c) => (c.id === currentCourseId ? { ...c, chapters: updatedChapters } : c))
        );
        setShowModal(false);
        setEditingChapter(null);
        setChapterData({ title: "", content: "", links: [] });
      } else {
        setError(data.message || "Failed to update chapters");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  const handleDeleteChapter = async (courseId, chapterId) => {
    const confirmDelete = window.confirm("Delete this chapter?");
    if (!confirmDelete) return;

    try {
      setError("");
      const token = localStorage.getItem("authToken");

      const course = courses.find((c) => c.id === courseId);
      const updatedChapters = course.chapters.filter((ch) => ch.id !== chapterId);

      const response = await fetch(
        `http://localhost:5555/api/admin/update-course-chapters/${courseId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ chapters: updatedChapters }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCourses((prev) =>
          prev.map((c) => (c.id === courseId ? { ...c, chapters: updatedChapters } : c))
        );
      } else {
        setError(data.message || "Failed to delete chapter");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  const handleDeleteCourse = (courseId) => {
    const confirmDelete = window.confirm("Delete entire course?");
    if (confirmDelete) {
      setCourses((prev) => prev.filter((c) => c.id !== courseId));
    }
  };

  const filteredCourses = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(filterText.toLowerCase()) ||
      c.id.toString().includes(filterText)
  );

  const addLink = (link) => setChapterData((prev) => ({ ...prev, links: [...prev.links, link] }));

  const removeLink = (index) =>
    setChapterData((prev) => ({ ...prev, links: prev.links.filter((_, i) => i !== index) }));

  const handleAddCourse = async () => {
    try {
      setError("");
      const token = localStorage.getItem("authToken");
      const response = await fetch("http://localhost:5555/api/admin/add-course", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newCourseData),
      });

      const data = await response.json();

      if (response.ok) {
        setCourses((prev) => [
          ...prev,
          { ...data.course, chapters: JSON.parse(data.course.chapters || "[]") },
        ]);

        setNewCourseData({
          title: "",
          description: "",
          subject: "",
          price: "",
          status: "active",
          chapters: [],
        });

        router.push("/course-list");
      } else {
        setError(data.message || "Failed to add course");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: "900px" }}>
      <h2 className="mb-4 fw-bold text-center">Manage Courses</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Add Course Section */}
      <div className="mb-4 border p-3 rounded shadow-sm">
        <h5 className="mb-3">Add New Course</h5>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Title"
          value={newCourseData.title}
          onChange={(e) => setNewCourseData({ ...newCourseData, title: e.target.value })}
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Description"
          value={newCourseData.description}
          onChange={(e) => setNewCourseData({ ...newCourseData, description: e.target.value })}
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Subject"
          value={newCourseData.subject}
          onChange={(e) => setNewCourseData({ ...newCourseData, subject: e.target.value })}
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Price"
          value={newCourseData.price}
          onChange={(e) => setNewCourseData({ ...newCourseData, price: e.target.value })}
        />
        <button className="btn btn-success" onClick={handleAddCourse}>
          <FaPlus className="me-1" /> Add Course
        </button>
      </div>

      {/* Filter */}
      <div className="mb-4 d-flex">
        <input
          type="text"
          className="form-control"
          placeholder="Filter by course name or ID..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        />
        <button className="btn btn-primary ms-2">
          <FaSearch /> Search
        </button>
      </div>

      {/* Courses List */}
      {filteredCourses.map((course, idx) => (
        <div key={course.id} className="card mb-3 shadow-sm">
          <div className="card-header d-flex justify-content-between align-items-center">
            <div>
              <strong>
                {idx + 1}. {course.title} (ID: {course.id})
              </strong>
              <p className="mb-0 text-muted">{course.subject}</p>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-success btn-sm d-flex align-items-center"
                onClick={() => openAddChapterModal(course.id)}
              >
                <FaPlus className="me-1" /> Add Chapter
              </button>
              <button
                className="btn btn-danger btn-sm d-flex align-items-center"
                onClick={() => handleDeleteCourse(course.id)}
              >
                <FaTrash className="me-1" /> Delete Course
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => toggleCourse(course.id)}>
                {expandedCourse === course.id ? "Collapse" : "Expand"}
              </button>
            </div>
          </div>

          {expandedCourse === course.id && (
            <div className="card-body">
              {course.chapters.length === 0 ? (
                <p className="text-muted">No chapters added yet.</p>
              ) : (
                <ul className="list-group">
                  {course.chapters.map((chapter) => (
                    <li
                      key={chapter.id}
                      className="list-group-item d-flex justify-content-between align-items-start"
                    >
                      <div>
                        <strong>{chapter.title}</strong>
                        <p className="mb-1">{chapter.content}</p>
                        {chapter.links.length > 0 && (
                          <ul>
                            {chapter.links.map((link, i) => (
                              <li key={i}>
                                <a href={link} target="_blank" rel="noreferrer">
                                  {link}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <div className="d-flex flex-column gap-2">
                        <button
                          className="btn btn-warning btn-sm d-flex align-items-center"
                          onClick={() => openEditChapterModal(course.id, chapter)}
                        >
                          <FaEdit className="me-1" /> Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm d-flex align-items-center"
                          onClick={() => handleDeleteChapter(course.id, chapter.id)}
                        >
                          <FaTrash className="me-1" /> Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      ))}

      {/* Chapter Modal */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editingChapter ? "Edit Chapter" : "Add Chapter"}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Chapter Title"
                  value={chapterData.title}
                  onChange={(e) => setChapterData({ ...chapterData, title: e.target.value })}
                />
                <textarea
                  className="form-control mb-2"
                  rows={4}
                  placeholder="Chapter Content"
                  value={chapterData.content}
                  onChange={(e) => setChapterData({ ...chapterData, content: e.target.value })}
                />
                <div className="mb-2">
                  <label className="form-label">Links</label>
                  <div className="d-flex mb-2">
                    <input
                      type="text"
                      className="form-control me-2"
                      placeholder="Add link..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.target.value) {
                          addLink(e.target.value);
                          e.target.value = "";
                        }
                      }}
                    />
                    <span className="text-muted small">Press Enter to add</span>
                  </div>
                  <ul className="list-group">
                    {chapterData.links.map((link, i) => (
                      <li
                        key={i}
                        className="list-group-item d-flex justify-content-between align-items-center py-1 px-2"
                      >
                        <a href={link} target="_blank" rel="noreferrer">
                          {link}
                        </a>
                        <button className="btn btn-sm btn-danger" onClick={() => removeLink(i)}>
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleModalSave}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
