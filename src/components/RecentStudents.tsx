import { toast } from "sonner";
import { Button } from "@/components/ui/button";

import { useData } from "@/context/DataContext";

const RecentStudents = () => {
  const { students, user } = useData();
  const isAdmin = user?.role === "admin";
  const recentStudents = students.slice(0, 5);
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-5 flex-1">
      <h3 className="text-base font-semibold text-foreground mb-4">Recent Students</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[400px]">
          <thead>
            <tr className="text-xs text-muted-foreground border-b border-border">
              <th className="text-left pb-2 font-medium">Name</th>
              <th className="text-left pb-2 font-medium">Grade</th>
              <th className="text-left pb-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentStudents.map((s) => (
              <tr key={s.name} className="border-b border-border last:border-0">
                <td className="py-3 text-sm font-medium text-foreground">{s.name}</td>
                <td className="py-3 text-sm text-muted-foreground">{s.grade}</td>
                <td className="py-3 flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs h-7 px-3 rounded-md"
                    onClick={() => toast(`Viewing details for ${s.name}`)}
                  >
                    View
                  </Button>
                  {isAdmin && (
                    <Button 
                      size="sm" 
                      className="text-xs h-7 px-3 rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => toast(`Opening edit modal for ${s.name}`)}
                    >
                      Edit
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentStudents;
