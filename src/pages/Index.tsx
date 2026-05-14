import StatsCards from "@/components/StatsCards";
import RecentStudents from "@/components/RecentStudents";
import UpcomingEvents from "@/components/UpcomingEvents";
import AttendanceChart from "@/components/AttendanceChart";
import Announcements from "@/components/Announcements";

const Index = () => {
  return (
    <div className="space-y-4">
      <StatsCards />
      <div className="flex flex-col lg:flex-row gap-4">
        <RecentStudents />
        <UpcomingEvents />
      </div>
      <div className="flex flex-col lg:flex-row gap-4">
        <AttendanceChart />
        <Announcements />
      </div>
    </div>
  );
};

export default Index;
