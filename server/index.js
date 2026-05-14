import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- Auth ---
app.post('/api/signup', async (req, res) => {
  const { email, password, name, role } = req.body;
  const trimmedEmail = email?.trim().toLowerCase();
  const trimmedPassword = password?.trim();
  try {
    const user = await prisma.user.create({
      data: {
        email: trimmedEmail,
        password: trimmedPassword,
        name,
        role: role || 'user'
      }
    });
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: "User already exists or invalid data" });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const trimmedEmail = email?.trim().toLowerCase();
  const trimmedPassword = password?.trim();
  
  const user = await prisma.user.findUnique({
    where: { email: trimmedEmail }
  });

  if (user && user.password === trimmedPassword) {
    res.json(user);
  } else {
    res.status(401).json({ error: "Invalid email or password" });
  }
});

// --- Students ---
app.get('/api/students', async (req, res) => {
  const students = await prisma.student.findMany();
  res.json(students);
});

app.post('/api/students', async (req, res) => {
  const { grade, ...rest } = req.body;
  const student = await prisma.student.create({ 
    data: { ...rest, grade: parseInt(grade) } 
  });
  res.json(student);
});

app.put('/api/students/:id', async (req, res) => {
  const { id } = req.params;
  const { grade, ...rest } = req.body;
  const student = await prisma.student.update({
    where: { id: parseInt(id) },
    data: { ...rest, grade: parseInt(grade) },
  });
  res.json(student);
});

app.delete('/api/students/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.student.delete({ where: { id: parseInt(id) } });
  res.json({ success: true });
});

// --- Classes ---
app.get('/api/classes', async (req, res) => {
  const classes = await prisma.class.findMany();
  res.json(classes);
});

app.post('/api/classes', async (req, res) => {
  const { grade, students, ...rest } = req.body;
  const classItem = await prisma.class.create({ 
    data: { ...rest, grade: parseInt(grade), students: parseInt(students) } 
  });
  res.json(classItem);
});

app.put('/api/classes/:id', async (req, res) => {
  const { id } = req.params;
  const { grade, students, ...rest } = req.body;
  const classItem = await prisma.class.update({
    where: { id: parseInt(id) },
    data: { ...rest, grade: parseInt(grade), students: parseInt(students) },
  });
  res.json(classItem);
});

app.delete('/api/classes/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.class.delete({ where: { id: parseInt(id) } });
  res.json({ success: true });
});

// --- Attendance ---
app.get('/api/attendance', async (req, res) => {
  const attendance = await prisma.attendance.findMany();
  res.json(attendance);
});

app.post('/api/attendance', async (req, res) => {
  const record = await prisma.attendance.create({ data: req.body });
  res.json(record);
});

app.put('/api/attendance/:studentId', async (req, res) => {
  const { studentId } = req.params;
  const { status, name, grade } = req.body;
  const sId = parseInt(studentId);
  
  try {
    const existing = await prisma.attendance.findFirst({
      where: { studentId: sId }
    });

    if (existing) {
      const record = await prisma.attendance.update({
        where: { id: existing.id },
        data: { status },
      });
      res.json(record);
    } else {
      const record = await prisma.attendance.create({
        data: {
          studentId: sId,
          name: name || "Unknown",
          grade: parseInt(grade) || 0,
          status: status
        }
      });
      res.json(record);
    }
  } catch (error) {
    console.error("Attendance update error:", error);
    res.status(500).json({ error: "Failed to update attendance" });
  }
});

// --- Assignments ---
app.get('/api/assignments', async (req, res) => {
  const assignments = await prisma.assignment.findMany();
  res.json(assignments);
});

app.post('/api/assignments', async (req, res) => {
  const { class: className, ...rest } = req.body;
  const assignment = await prisma.assignment.create({ 
    data: { ...rest, className: className || rest.className } 
  });
  res.json(assignment);
});

app.put('/api/assignments/:id', async (req, res) => {
  const { id } = req.params;
  const { class: className, ...rest } = req.body;
  const assignment = await prisma.assignment.update({
    where: { id: parseInt(id) },
    data: { ...rest, className: className || rest.className },
  });
  res.json(assignment);
});

app.delete('/api/assignments/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.assignment.delete({ where: { id: parseInt(id) } });
  res.json({ success: true });
});

// --- Events ---
app.get('/api/events', async (req, res) => {
  const events = await prisma.event.findMany();
  res.json(events);
});

app.post('/api/events', async (req, res) => {
  const event = await prisma.event.create({ data: req.body });
  res.json(event);
});

app.put('/api/events/:id', async (req, res) => {
  const { id } = req.params;
  const event = await prisma.event.update({
    where: { id: parseInt(id) },
    data: req.body,
  });
  res.json(event);
});

app.delete('/api/events/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.event.delete({ where: { id: parseInt(id) } });
  res.json({ success: true });
});

// --- Announcements ---
app.get('/api/announcements', async (req, res) => {
  const announcements = await prisma.announcement.findMany();
  res.json(announcements);
});

app.post('/api/announcements', async (req, res) => {
  const announcement = await prisma.announcement.create({ data: req.body });
  res.json(announcement);
});

app.put('/api/announcements/:id', async (req, res) => {
  const { id } = req.params;
  const announcement = await prisma.announcement.update({
    where: { id: parseInt(id) },
    data: req.body,
  });
  res.json(announcement);
});

app.delete('/api/announcements/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.announcement.delete({ where: { id: parseInt(id) } });
  res.json({ success: true });
});

// --- Dashboard Stats ---
app.get('/api/stats', async (req, res) => {
  try {
    const studentCount = await prisma.student.count();
    const classCount = await prisma.class.count();
    const assignmentCount = await prisma.assignment.count();
    const attendanceRecords = await prisma.attendance.findMany();
    const presentCount = attendanceRecords.filter(a => a.status === 'Present').length;
    const attendanceRate = attendanceRecords.length > 0 ? Math.round((presentCount / attendanceRecords.length) * 100) : 0;

    res.json({
      students: studentCount,
      classes: classCount,
      assignments: assignmentCount,
      attendanceRate: `${attendanceRate}%`,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something broke!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
