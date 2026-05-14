import { Bell, CheckCircle, Info, AlertTriangle, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  type: "info" | "success" | "warning";
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: 1, title: "New Student Enrolled", message: "Alice Johnson has been enrolled in Grade 10A.", time: "2 min ago", type: "success", read: false },
  { id: 2, title: "Attendance Alert", message: "Grade 9B has 15% absent students today.", time: "15 min ago", type: "warning", read: false },
  { id: 3, title: "Assignment Submitted", message: "28/32 students submitted Algebra Homework Ch. 5.", time: "1 hour ago", type: "info", read: false },
  { id: 4, title: "Parent-Teacher Meeting", message: "Meeting scheduled for tomorrow at 3:00 PM.", time: "2 hours ago", type: "info", read: true },
  { id: 5, title: "Exam Schedule Published", message: "Final exam schedule for Spring 2026 is now available.", time: "5 hours ago", type: "success", read: true },
  { id: 6, title: "Low Attendance Warning", message: "Michael Smith has been absent 5 days this month.", time: "1 day ago", type: "warning", read: true },
  { id: 7, title: "New Assignment Created", message: "Python Basics Project added for Computer Science Grade 12A.", time: "1 day ago", type: "info", read: true },
  { id: 8, title: "Grade Report Ready", message: "Mid-term grade reports are ready for download.", time: "2 days ago", type: "success", read: true },
];

const typeConfig = {
  info: { icon: Info, colorClass: "text-info bg-info/10" },
  success: { icon: CheckCircle, colorClass: "text-success bg-success/10" },
  warning: { icon: AlertTriangle, colorClass: "text-warning bg-warning/10" },
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filtered = filter === "unread" ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : "All caught up!"}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={markAllRead}>
          Mark all as read
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`text-sm px-4 py-1.5 rounded-lg font-medium transition-colors ${
            filter === "all" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border hover:bg-muted"
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter("unread")}
          className={`text-sm px-4 py-1.5 rounded-lg font-medium transition-colors ${
            filter === "unread" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border hover:bg-muted"
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notification list */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <Bell className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No notifications to show</p>
          </div>
        ) : (
          filtered.map((n) => {
            const config = typeConfig[n.type];
            const Icon = config.icon;
            return (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                className={`bg-card rounded-xl border shadow-sm p-4 flex items-start gap-3 cursor-pointer transition-colors hover:bg-muted/30 ${
                  !n.read ? "border-primary/30 bg-primary/5" : "border-border"
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${config.colorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-foreground">{n.title}</h4>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">{n.time}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteNotification(n.id); }}
                  className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Notifications;
