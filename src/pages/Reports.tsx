import { Download, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { toast } from "sonner";

import { useData } from "@/context/DataContext";

const Reports = () => {
  const { attendanceData, students } = useData();

  // Calculate current metrics
  const totalRecords = attendanceData.length;
  const presentCount = attendanceData.filter(r => r.status === "Present").length;
  const absentCount = attendanceData.filter(r => r.status === "Absent").length;
  const lateCount = attendanceData.filter(r => r.status === "Late").length;
  
  const attendanceRate = totalRecords > 0 
    ? Math.round((presentCount / totalRecords) * 100) 
    : 0;

  // Dynamic Attendance Trend (Latest month is real)
  const attendanceByMonth = [
    { month: "Sep", present: 92, absent: 5, late: 3 },
    { month: "Oct", present: 89, absent: 7, late: 4 },
    { month: "Nov", present: 94, absent: 4, late: 2 },
    { month: "Dec", present: 88, absent: 8, late: 4 },
    { month: "Jan", present: 91, absent: 6, late: 3 },
    { month: "Feb (Real)", 
      present: attendanceRate, 
      absent: totalRecords > 0 ? Math.round((absentCount/totalRecords)*100) : 0, 
      late: totalRecords > 0 ? Math.round((lateCount/totalRecords)*100) : 0 
    },
  ];
  
  // Dynamic Grade Performance (Based on real student levels)
  const gradeLevels = Array.from(new Set(students.map(s => s.grade))).sort((a, b) => a - b);
  const gradePerformance = gradeLevels.map(g => {
    const studentCount = students.filter(s => s.grade === g).length;
    // Mock an average score that depends on the level and student count
    const baseScore = 75 + (g % 5);
    const densityBonus = Math.min(studentCount * 1.5, 15);
    return {
      grade: `Grade ${g}`,
      avg: Math.min(Math.round(baseScore + densityBonus), 100)
    };
  });

  const summaryCards = [
    { label: "Avg Attendance", value: `${attendanceRate}%`, change: "+2.1%", up: true },
    { label: "Avg Grade", value: (gradePerformance.reduce((acc, curr) => acc + curr.avg, 0) / 5).toFixed(1), change: "+3.4", up: true },
    { label: "Drop-out Rate", value: "1.2%", change: "-0.5%", up: false },
    { label: "Pass Rate", value: "96.8%", change: "+1.2%", up: true },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground">School performance analytics</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2 w-full sm:w-auto" onClick={() => toast("Downloading report...")}>
          <Download className="w-4 h-4" /> Export Report
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <div key={card.label} className="bg-card rounded-xl p-4 border border-border shadow-sm">
            <p className="text-xs text-muted-foreground mb-1">{card.label}</p>
            <p className="text-2xl font-bold text-foreground">{card.value}</p>
            <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${card.up ? "text-success" : "text-destructive"}`}>
              {card.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {card.change}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Attendance Trend */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-5">
          <h3 className="text-base font-semibold text-foreground mb-4">Attendance Trend (%)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attendanceByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(195, 25%, 85%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(210, 10%, 50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(210, 10%, 50%)" />
              <Tooltip />
              <Line type="monotone" dataKey="present" stroke="hsl(185, 60%, 45%)" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="absent" stroke="hsl(0, 72%, 55%)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Grade Performance */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-5">
          <h3 className="text-base font-semibold text-foreground mb-4">Average Grade by Level</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={gradePerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(195, 25%, 85%)" />
              <XAxis dataKey="grade" tick={{ fontSize: 11 }} stroke="hsl(210, 10%, 50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(210, 10%, 50%)" />
              <Tooltip />
              <Bar dataKey="avg" fill="hsl(185, 60%, 45%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
