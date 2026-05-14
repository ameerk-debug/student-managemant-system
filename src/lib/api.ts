const API_URL = 'http://localhost:5000/api';

export const api = {
  // Students
  getStudents: () => fetch(`${API_URL}/students`).then(res => res.json()),
  addStudent: (student: any) => fetch(`${API_URL}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  }).then(res => res.json()),
  updateStudent: (id: number, student: any) => fetch(`${API_URL}/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  }).then(res => res.json()),
  deleteStudent: (id: number) => fetch(`${API_URL}/students/${id}`, { method: 'DELETE' }).then(res => res.json()),

  // Classes
  getClasses: () => fetch(`${API_URL}/classes`).then(res => res.json()),
  addClass: (classItem: any) => fetch(`${API_URL}/classes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(classItem)
  }).then(res => res.json()),
  updateClass: (id: number, classItem: any) => fetch(`${API_URL}/classes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(classItem)
  }).then(res => res.json()),
  deleteClass: (id: number) => fetch(`${API_URL}/classes/${id}`, { method: 'DELETE' }).then(res => res.json()),

  // Events
  getEvents: () => fetch(`${API_URL}/events`).then(res => res.json()),
  addEvent: (event: any) => fetch(`${API_URL}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event)
  }).then(res => res.json()),
  updateEvent: (id: number, event: any) => fetch(`${API_URL}/events/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event)
  }).then(res => res.json()),
  deleteEvent: (id: number) => fetch(`${API_URL}/events/${id}`, { method: 'DELETE' }).then(res => res.json()),

  // Announcements
  getAnnouncements: () => fetch(`${API_URL}/announcements`).then(res => res.json()),
  addAnnouncement: (announcement: any) => fetch(`${API_URL}/announcements`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(announcement)
  }).then(res => res.json()),
  updateAnnouncement: (id: number, announcement: any) => fetch(`${API_URL}/announcements/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(announcement)
  }).then(res => res.json()),
  deleteAnnouncement: (id: number) => fetch(`${API_URL}/announcements/${id}`, { method: 'DELETE' }).then(res => res.json()),

  // Attendance
  getAttendance: () => fetch(`${API_URL}/attendance`).then(res => res.json()),
  addAttendance: (record: any) => fetch(`${API_URL}/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record)
  }).then(res => res.json()),
  updateAttendance: (id: number, record: any) => fetch(`${API_URL}/attendance/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record)
  }).then(res => res.json()),

  // Assignments
  getAssignments: () => fetch(`${API_URL}/assignments`).then(res => res.json()),
  addAssignment: (assignment: any) => fetch(`${API_URL}/assignments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(assignment)
  }).then(res => res.json()),
  updateAssignment: (id: number, assignment: any) => fetch(`${API_URL}/assignments/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(assignment)
  }).then(res => res.json()),
  deleteAssignment: (id: number) => fetch(`${API_URL}/assignments/${id}`, { method: 'DELETE' }).then(res => res.json()),

  // Stats
  getStats: () => fetch(`${API_URL}/stats`).then(res => res.json()),

  // Auth
  login: (credentials: any) => fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  }).then(res => {
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  }),
  signup: (userData: any) => fetch(`${API_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  }).then(res => {
    if (!res.ok) throw new Error('Signup failed');
    return res.json();
  }),
};
