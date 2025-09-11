"use client";

import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Ensure you have this line to load Bootstrap's CSS
import "bootstrap-icons/font/bootstrap-icons.css";

// Dummy course data with prices and descriptions
const dummyCourses = [
  { id: 1, title: "Mathematics 101", subject: "Math", description: "An introductory course to fundamental mathematical concepts, from algebra to calculus.", price: 25000, image: "https://images.unsplash.com/photo-1628155928802-76678a10d611?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1hdGhlbWF0aWNzfGVufDB8fDB8fHww" },
  { id: 2, title: "Physics Fundamentals", subject: "Science", description: "Explore the core principles of physics, from mechanics to thermodynamics and beyond.", price: 30000, image: "https://images.unsplash.com/photo-1581093557929-e58f2f451493?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGh5c2ljc3xlbnwwfHwwfHx8MA%3D%3D" },
  { id: 3, title: "Introduction to Programming", subject: "Computer Science", description: "Learn the basics of coding with an emphasis on problem-solving and logical thinking.", price: 35000, image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvbXB1dGVyJTIwc2NpZW5jZXxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 4, title: "English Literature", subject: "Languages", description: "Dive into classic and modern works of English literature and literary theory.", price: 20000, image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 5, title: "Biology Basics", subject: "Science", description: "Understand the foundational concepts of life sciences, including genetics and cell biology.", price: 28000, image: "https://images.unsplash.com/photo-1582210741235-8b3d64c015b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJpb2xvZ3l8ZW58MHx8MHx8fDA%3D" },
  { id: 6, title: "Digital Marketing Strategy", subject: "Business", description: "Master the art of online promotion and brand building with practical case studies.", price: 45000, image: "https://images.unsplash.com/photo-1563986768605-da4d1480bd74?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGRpZ2l0YWwlMjBtYXJrZXRpbmd8ZW58MHx8MHx8fDA%3D" },
  { id: 7, title: "Art History", subject: "Humanities", description: "A journey through art from the Renaissance to modern times, exploring key movements.", price: 22000, image: "https://images.unsplash.com/photo-1549887552-cb1071d3e37c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXJ0JTIwaGlzdG9yeXxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 8, title: "Creative Writing", subject: "Languages", description: "Develop your voice and style with exercises in fiction, poetry, and non-fiction.", price: 26000, image: "https://images.unsplash.com/photo-1507925921958-81a432742961?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNyZWF0aXZlJTIwd3JpdGluZ3xlbnwwfHwwfHx8MA%3D%3D" },
];

const universityLogos = [
  { name: "Oxford", url: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Oxford_University_Coat_of_Arms.svg" },
  { name: "Stanford", url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Stanford_University_seal_2.svg" },
  { name: "Harvard", url: "https://upload.wikimedia.org/wikipedia/en/thumb/2/29/Harvard_University_Shield.svg/1200px-Harvard_University_Shield.svg.png" },
  { name: "MIT", url: "https://upload.wikimedia.org/wikipedia/commons/e/e0/MIT_seal.svg" },
];

// Courses Component
function Courses({ courses }) {
  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      {courses.length > 0 ? (
        courses.map((course) => (
          <div key={course.id} className="col">
            <div className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden"
                 style={{ transition: 'transform 0.3s ease-in-out', cursor: 'pointer' }}
                 onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                 onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              <img src={course.image} className="card-img-top" alt={`Image for ${course.title}`} style={{ height: '200px', objectFit: 'cover' }} />
              <div className="card-body d-flex flex-column">
                <span className="badge rounded-pill bg-primary text-white mb-2" style={{ width: 'fit-content' }}>{course.subject}</span>
                <h5 className="card-title fw-bold text-dark">{course.title}</h5>
                <p className="card-text text-muted flex-grow-1">{course.description}</p>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <h6 className="card-subtitle text-primary fw-bold" style={{ fontSize: '1.2rem' }}>LKR {course.price.toLocaleString()}</h6>
                  <a href="#" className="btn btn-primary">Enroll Now</a>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-12 text-center py-5">
          <p className="fs-4 text-muted">No courses found for this filter.</p>
        </div>
      )}
    </div>
  );
}

// Home Page
export default function Home() {
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");

  // Dynamically get unique subjects from dummyCourses
  const subjects = ["All", ...new Set(dummyCourses.map(course => course.subject))];
  const priceRanges = [
    { label: "All", min: 0, max: Infinity },
    { label: "LKR 20,000 - 30,000", min: 20000, max: 30000 },
    { label: "LKR 30,001 - 40,000", min: 30001, max: 40000 },
    { label: "LKR 40,000+", min: 40000, max: Infinity },
  ];

  const filteredCourses = dummyCourses.filter(course => {
    const passesSubject = subjectFilter === "All" || course.subject === subjectFilter;
    const priceRange = priceRanges.find(range => range.label === priceFilter);
    const passesPrice = priceFilter === "All" || (course.price >= priceRange.min && course.price <= priceRange.max);
    return passesSubject && passesPrice;
  });

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      {/* Full-width Hero Section */}
      <div className="container-fluid text-center py-5 bg-primary text-white" style={{ background: 'linear-gradient(45deg, #0d6efd, #6f42c1)' }}>
        <h1 className="display-3 fw-bold mb-3">Welcome to StudyHub</h1>
        <p className="lead mb-4 opacity-75">
          Your modern learning platform for students, courses, and enrollments.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <a href="#" className="btn btn-outline-light btn-lg rounded-pill shadow-sm">
            <i className="bi bi-person-circle me-2"></i> Manage Students
          </a>
          <a href="#" className="btn btn-outline-light btn-lg rounded-pill shadow-sm">
            <i className="bi bi-book-half me-2"></i> Browse Courses
          </a>
          <a href="#" className="btn btn-outline-light btn-lg rounded-pill shadow-sm">
            <i className="bi bi-card-checklist me-2"></i> View Enrollments
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-fluid flex-grow-1 d-flex flex-column py-5">
        <h2 className="mb-4 text-center fw-bold text-dark">Explore Our Courses <i className="bi bi-grid-3x3-gap-fill"></i></h2>

        {/* Filtering Options */}
        <div className="d-flex justify-content-center mb-5 gap-3 flex-wrap">
          {/* Subject Filter Dropdown */}
          <div className="dropdown">
            <button className="btn btn-outline-secondary dropdown-toggle" type="button" id="subjectFilterButton" data-bs-toggle="dropdown" aria-expanded="false">
              <i className="bi bi-tag-fill me-2"></i> Subject: {subjectFilter}
            </button>
            <ul className="dropdown-menu" aria-labelledby="subjectFilterButton">
              {subjects.map(sub => (
                <li key={sub}>
                  <a className={`dropdown-item ${subjectFilter === sub ? 'active' : ''}`} href="#" onClick={() => setSubjectFilter(sub)}>
                    {sub}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Price Filter Dropdown */}
          <div className="dropdown">
            <button className="btn btn-outline-secondary dropdown-toggle" type="button" id="priceFilterButton" data-bs-toggle="dropdown" aria-expanded="false">
              <i className="bi bi-cash-stack me-2"></i> Price: {priceFilter}
            </button>
            <ul className="dropdown-menu" aria-labelledby="priceFilterButton">
              {priceRanges.map(range => (
                <li key={range.label}>
                  <a className={`dropdown-item ${priceFilter === range.label ? 'active' : ''}`} href="#" onClick={() => setPriceFilter(range.label)}>
                    {range.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Course List */}
        <div className="flex-grow-1">
          <Courses courses={filteredCourses} />
        </div>
      </div>

      ---

      {/* Expert Section */}
      <div className="container-fluid py-5 text-center bg-white">
        <h2 className="mb-4 fw-bold">Learn from World Leading Experts</h2>
        <p className="lead text-muted mb-5">Our instructors are affiliated with some of the most prestigious institutions globally.</p>
        <div className="d-flex justify-content-center align-items-center gap-5 flex-wrap">
          {universityLogos.map(logo => (
            <img 
              key={logo.name}
              src={logo.url} 
              alt={`${logo.name} University Logo`} 
              className="img-fluid" 
              style={{ height: '70px', filter: 'grayscale(100%) opacity(70%)', transition: 'filter 0.3s ease-in-out' }} 
              onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0%) opacity(100%)'}
              onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(100%) opacity(70%)'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}