import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

import { useData } from "@/context/DataContext";

const AttendanceChart = () => {
  const { attendanceData } = useData();

  const present = attendanceData.filter(r => r.status === "Present").length;
  const absent = attendanceData.filter(r => r.status === "Absent").length;
  const late = attendanceData.filter(r => r.status === "Late").length;

  const data = [
    { name: "Present", value: present, color: "hsl(185, 60%, 45%)" },
    { name: "Absent", value: absent, color: "hsl(160, 55%, 45%)" },
    { name: "Late", value: late, color: "hsl(35, 85%, 55%)" },
  ];
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-5 flex-1">
      <h3 className="text-base font-semibold text-foreground mb-2">Attendance Overview</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="40%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Legend
            verticalAlign="middle"
            align="right"
            layout="vertical"
            iconType="circle"
            iconSize={8}
            formatter={(value: string) => (
              <span className="text-sm text-foreground">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-xs text-muted-foreground">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttendanceChart;
