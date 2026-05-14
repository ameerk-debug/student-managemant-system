import { useState } from "react";
import { CheckCircle, XCircle, Clock, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Status = "Present" | "Absent" | "Late";

import { useData } from "@/context/DataContext";
import { api } from "@/lib/api";

const statusConfig: Record<Status, { icon: typeof CheckCircle; colorClass: string }> = {
  Present: { icon: CheckCircle, colorClass: "text-success bg-success/10" },
  Absent: { icon: XCircle, colorClass: "text-destructive bg-destructive/10" },
  Late: { icon: Clock, colorClass: "text-warning bg-warning/10" },
};

const Attendance = () => {
  const { attendanceData, setAttendanceData, user } = useData();
  const isAdmin = user?.role === "admin";

  const updateStatus = async (studentId: number, status: Status) => {
    const record = attendanceData.find(r => r.studentId === studentId);
    try {
      const updatedRecord = await api.updateAttendance(studentId, { 
        status, 
        name: record?.name, 
        grade: record?.grade 
      });
      setAttendanceData((prev) => prev.map((r) => (r.studentId === studentId ? { ...r, ...updatedRecord } : r)));
      toast.success(`Attendance updated to ${status}`);
    } catch (error) {
      toast.error("Failed to update attendance");
    }
  };

  const summary = {
    present: attendanceData.filter((r) => r.status === "Present").length,
    absent: attendanceData.filter((r) => r.status === "Absent").length,
    late: attendanceData.filter((r) => r.status === "Late").length,
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
          <p className="text-sm text-muted-foreground">Today's attendance — {new Date().toLocaleDateString()}</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2 w-full sm:w-auto" onClick={() => toast("Exporting attendance records...")}>
          <Download className="w-4 h-4" /> Export
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-success" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Present</p>
            <p className="text-xl font-bold text-foreground">{summary.present}</p>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
            <XCircle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Absent</p>
            <p className="text-xl font-bold text-foreground">{summary.absent}</p>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
            <Clock className="w-5 h-5 text-warning" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Late</p>
            <p className="text-xl font-bold text-foreground">{summary.late}</p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Name</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Grade</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Mark Attendance</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((r) => {
                const config = statusConfig[r.status];
                const Icon = config.icon;
                return (
                  <tr key={r.studentId} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-3 text-sm font-medium text-foreground">{r.name}</td>
                    <td className="px-5 py-3 text-sm text-muted-foreground">{r.grade}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${config.colorClass}`}>
                        <Icon className="w-3 h-3" /> {r.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 flex gap-1.5">
                      {isAdmin ? (
                        (["Present", "Absent", "Late"] as Status[]).map((s) => (
                          <button
                            key={s}
                            onClick={() => updateStatus(r.studentId, s)}
                            className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                              r.status === s
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-card text-muted-foreground border-border hover:bg-muted"
                            }`}
                          >
                            {s}
                          </button>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground italic">View only</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
