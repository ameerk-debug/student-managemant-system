import { useData } from "@/context/DataContext";
import { Users, BarChart3, CheckSquare, FileText } from "lucide-react";

const StatsCards = () => {
  const { students, classesData, attendanceData, assignments } = useData();

  const totalStudents = students.length;
  const totalClasses = classesData.length;
  const totalAssignments = assignments.length;
  
  const presentCount = attendanceData.filter(r => r.status === "Present").length;
  const attendanceRate = attendanceData.length > 0 
    ? Math.round((presentCount / attendanceData.length) * 100) 
    : 0;

  const stats = [
    { icon: Users, label: "Total Students", value: totalStudents.toString(), color: "text-primary" },
    { icon: BarChart3, label: "Total Classes", value: totalClasses.toString(), color: "text-info" },
    { icon: CheckSquare, label: "Attendance", value: `${attendanceRate}%`, color: "text-success" },
    { icon: FileText, label: "Assignments", value: totalAssignments.toString(), color: "text-accent" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card rounded-xl p-4 shadow-sm border border-border flex items-center gap-3"
        >
          <div className={`w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center`}>
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
