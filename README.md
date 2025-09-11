# StudyHub

StudyHub is a web-based online learning platform that enables students to browse courses, enroll in them, and track progress. Admins can manage courses, view enrollments, and receive notifications from students dynamically.  

---

## **Table of Contents**
1. [Features](#features)  
2. [System Architecture](#system-architecture)  
3. [Database Structure](#database-structure)  
4. [APIs](#apis)  
5. [Frontend](#frontend)  
6. [Backend](#backend)  
7. [Notifications](#notifications)  
8. [Setup Guide](#setup-guide)  

---

## **Features**

- Students:  
  - Browse courses by subject  
  - Enroll in courses  
  - Track course progress  
  - Receive payment confirmation  

- Admins:  
  - Manage courses (CRUD)  
  - View student enrollments  
  - View reports  
  - Receive real-time notifications from students  

- Lecturer:  
  - Manage courses  
  - Access student list  

---

## **System Architecture**

- Frontend: Next.js, React, Bootstrap, React Icons  
- Backend: Node.js, Express.js, PostgreSQL  
- Authentication: JWT-based token system  
- Notifications: Dynamic, real-time-like Facebook notifications (stored in database, rendered in UI)  

---

## **Database Structure**

### Users Table

| Column      | Type    | Description                   |
|------------|---------|-------------------------------|
| id         | SERIAL  | Primary key                   |
| email      | TEXT    | User email, unique            |
| password   | TEXT    | Hashed password (bcrypt)      |
| is_admin   | BOOLEAN | True if admin, default false  |
| name       | TEXT    | User display name             |

### Courses Table

| Column       | Type      | Description                                  |
|-------------|----------|----------------------------------------------|
| id          | SERIAL   | Primary key                                  |
| title       | TEXT     | Course title                                 |
| description | TEXT     | Course description                           |
| subject     | TEXT     | Subject category                             |
| content     | JSONB    | Lessons / modules in JSON format             |
| price       | NUMERIC  | Course price                                 |
| status      | TEXT     | active/inactive                              |
| created_at  | TIMESTAMP| Auto timestamp of creation                   |
| created_by  | INT      | FK to `users.id`                             |

### Enrollments Table

| Column      | Type      | Description                        |
|------------|-----------|------------------------------------|
| id         | SERIAL    | Primary key                        |
| course_id  | INT       | FK to `courses.id`                 |
| student_id | INT       | FK to `users.id`                   |
| created_at | TIMESTAMP | Auto timestamp of enrollment       |

### Notifications Table

| Column      | Type      | Description                                 |
|------------|-----------|---------------------------------------------|
| id         | SERIAL    | Primary key                                 |
| user_id    | INT       | FK to `users.id` (recipient)               |
| type       | TEXT      | Type of notification                        |
| message    | TEXT      | Notification message                         |
| link       | TEXT      | Optional link to relevant resource          |
| is_read    | BOOLEAN   | Flag if notification has been read          |
| created_at | TIMESTAMP | Timestamp when notification created         |

---

## **APIs**

### Authentication

| Endpoint           | Method | Description                  | Auth Required |
|------------------|--------|------------------------------|---------------|
| `/api/auth/login` | POST   | Login user                   | No            |
| `/api/auth/signup`| POST   | Register student             | No            |

### Courses

| Endpoint                 | Method | Description                  | Auth Required |
|--------------------------|--------|------------------------------|---------------|
| `/api/courses`           | GET    | Fetch all courses            | No            |
| `/api/courses/:id`       | GET    | Fetch single course details  | No            |
| `/api/admin/courses`     | POST   | Create new course            | Admin         |
| `/api/admin/courses/:id` | PUT    | Update course                | Admin         |
| `/api/admin/courses/:id` | DELETE | Delete course                | Admin         |

### Enrollments

| Endpoint                    | Method | Description                      | Auth Required |
|-----------------------------|--------|----------------------------------|---------------|
| `/api/enroll`               | POST   | Add or update student enrollment | Student/Admin |
| `/api/admin/enrollments`    | GET    | Fetch all enrollments            | Admin         |

### Notifications

| Endpoint                     | Method | Description                   | Auth Required |
|-------------------------------|--------|-------------------------------|---------------|
| `/api/notifications`          | GET    | Fetch user notifications      | Authenticated |
| `/api/notifications/mark-read` | POST | Mark notification as read     | Authenticated |

---

## **Frontend**

- Built using **Next.js**  
- Pages include:
  - `/` Home  
  - `/courses` Course listing  
  - `/student-dashboard` Student dashboard  
  - `/admin-dashboard` Admin dashboard  
  - `/enrollment-management` Enrollment listing (Admin)  
- Features dynamic sidebar navigation depending on **user role**  
- Responsive UI using **Bootstrap**  
- Modal forms for **enrollment/payment**  
- Search functionality on enrollment lists  

---

## **Backend**

- Built using **Node.js & Express**  
- **PostgreSQL** for relational database  
- JWT authentication middleware (`auth.js`)  
- API routes organized by **user/admin**  
- Handles CRUD for courses, enrollments, and notifications  
- Passwords stored securely using **bcrypt**  

---

## **Notifications**

- Students can send notifications to Admin (like messages/questions)  
- Admin sees a dynamic list of notifications (like Facebook notification dropdown)  
- Notification table tracks:
  - sender (`user_id`)  
  - message content  
  - link to relevant page  
  - read/unread state  

---

## **Setup Guide**

### Backend

```bash
git clone <repo-url>
cd backend
npm install
