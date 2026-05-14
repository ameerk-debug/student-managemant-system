import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api } from "@/lib/api";

// Types
export type Student = { id: number; name: string; grade: number; section: string; gender: string; contact: string; status: string; };
export type ClassItem = { id: number; name: string; grade: number; section: string; teacher: string; students: number; schedule: string; };
export type AttendanceStatus = "Present" | "Absent" | "Late";
export type AttendanceItem = { id: number; studentId: number; name: string; grade: number; status: AttendanceStatus; };
export type AssignmentItem = { id: number; title: string; class: string; dueDate: string; submissions: number; total: number; status: string; };
export type EventItem = { id: number; title: string; date: string; color: string; };
export type AnnouncementItem = { id: number; title: string; description: string; };

type DataContextType = {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  classesData: ClassItem[];
  setClassesData: React.Dispatch<React.SetStateAction<ClassItem[]>>;
  attendanceData: AttendanceItem[];
  setAttendanceData: React.Dispatch<React.SetStateAction<AttendanceItem[]>>;
  assignments: AssignmentItem[];
  setAssignments: React.Dispatch<React.SetStateAction<AssignmentItem[]>>;
  events: EventItem[];
  setEvents: React.Dispatch<React.SetStateAction<EventItem[]>>;
  announcements: AnnouncementItem[];
  setAnnouncements: React.Dispatch<React.SetStateAction<AnnouncementItem[]>>;
  isAuthenticated: boolean;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  user: any | null;
  setUser: React.Dispatch<React.SetStateAction<any | null>>;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [classesData, setClassesData] = useState<ClassItem[]>([]);
  const [attendanceData, setAttendanceData] = useState<AttendanceItem[]>([]);
  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!localStorage.getItem("user"));
  const [user, setUser] = useState<any | null>(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });


  useEffect(() => {
    const loadData = async () => {
      try {
        const [s, c, att, ass, ev, ann] = await Promise.all([
          api.getStudents(),
          api.getClasses(),
          api.getAttendance(),
          api.getAssignments(),
          api.getEvents(),
          api.getAnnouncements(),
        ]);
        setStudents(s);
        setClassesData(c);
        
        // Merge students with attendance records
        // Sort by date descending to get the latest record first
        const sortedAtt = [...att].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        
        const mergedAttendance = s.map((student: Student) => {
          // Find the latest record that matches studentId, or fallback to name
          const record = sortedAtt.find((a: any) => a.studentId === student.id) || 
                         sortedAtt.find((a: any) => a.studentId === null && a.name === student.name);
          
          return {
            id: record?.id || student.id,
            studentId: student.id,
            name: student.name,
            grade: student.grade,
            status: (record?.status as AttendanceStatus) || ("Present" as const)
          };
        });
        setAttendanceData(mergedAttendance);

        setAssignments(ass);
        setEvents(ev);
        setAnnouncements(ann);
      } catch (error) {
        console.error("Failed to fetch data from backend", error);
      }
    };
    loadData();
  }, []);

  return (
    <DataContext.Provider value={{
      students, setStudents,
      classesData, setClassesData,
      attendanceData, setAttendanceData,
      assignments, setAssignments,
      events, setEvents,
      announcements, setAnnouncements,
      isAuthenticated, setIsAuthenticated,
      user, setUser
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
