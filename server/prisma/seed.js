import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.announcement.deleteMany();
  await prisma.event.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.class.deleteMany();
  await prisma.student.deleteMany();

  // Students
  await prisma.student.createMany({
    data: [
      { name: "Alice Johnson", grade: 10, section: "A", gender: "Female", contact: "alice@email.com", status: "Active" },
      { name: "Michael Smith", grade: 9, section: "B", gender: "Male", contact: "michael@email.com", status: "Active" },
      { name: "Emily Davis", grade: 11, section: "A", gender: "Female", contact: "emily@email.com", status: "Active" },
    ],
  });

  // Classes
  await prisma.class.createMany({
    data: [
      { name: "Mathematics", grade: 10, section: "A", teacher: "Mr. Robert King", students: 32, schedule: "Mon, Wed, Fri - 9:00 AM" },
      { name: "Physics", grade: 11, section: "B", teacher: "Dr. Alan Green", students: 28, schedule: "Mon, Wed - 11:00 AM" },
    ],
  });

  // Events
  await prisma.event.createMany({
    data: [
      { title: "Parent-Teacher Meeting", date: "Tomorrow", color: "text-primary" },
      { title: "Science Fair", date: "April 25", color: "text-success" },
    ],
  });

  // Announcements
  await prisma.announcement.createMany({
    data: [
      { title: "Exam Schedule Updated", description: "New exam schedule posted." },
      { title: "School Trip This Friday", description: "Don't forget to bring a permission slips!" },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
