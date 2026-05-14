import { useState } from "react";
import { User, Lock, Bell, Palette, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useData } from "@/context/DataContext";

const tabs = [
  { icon: User, label: "Profile" },
  { icon: Lock, label: "Security" },
  { icon: Bell, label: "Notifications" },
  { icon: Palette, label: "Appearance" },
  { icon: Globe, label: "Language" },
  { icon: Shield, label: "Privacy" },
];

const Settings = () => {
  const { user } = useData();
  const [activeTab, setActiveTab] = useState("Profile");
  
  // Theme state
  const [theme, setTheme] = useState("System");
  const [fontSize, setFontSize] = useState("Medium");
  
  // Dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleSaveProfile = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
      loading: 'Saving profile...',
      success: 'Profile updated successfully!',
      error: 'Error updating profile',
    });
  };

  const handleUpdatePassword = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
      loading: 'Updating password...',
      success: 'Password updated successfully!',
      error: 'Error updating password',
    });
  };

  const handleDeleteAccount = () => {
    setIsDeleteOpen(false);
    toast.success("Account deletion requested.");
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Tabs */}
        <div className="w-full md:w-52 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.label
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 bg-card rounded-xl border border-border shadow-sm p-4 md:p-6 overflow-hidden">
          {activeTab === "Profile" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Profile Information</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-xl font-bold text-primary">
                    {user?.name?.split(" ").map((n: string) => n[0]).join("").toUpperCase() || "U"}
                  </span>
                </div>
                <div>
                  <Button variant="outline" size="sm" onClick={() => toast("Photo picker opened")}>Change Photo</Button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">First Name</label>
                  <Input defaultValue="" placeholder="First Name" className="bg-background" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Last Name</label>
                  <Input defaultValue="" placeholder="Last Name" className="bg-background" />
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                  <Input defaultValue={user?.email || ""} placeholder="email@example.com" className="bg-background" />
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                  <Input defaultValue="" placeholder="+1..." className="bg-background" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Role</label>
                  <Input defaultValue={user?.role === 'admin' ? 'Administrator' : 'User'} disabled className="bg-muted" />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
                <Button variant="outline" className="w-full sm:w-auto" onClick={() => toast("Changes cancelled")}>Cancel</Button>
                <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleSaveProfile}>Save Changes</Button>
              </div>
            </div>
          )}

          {activeTab === "Security" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Security Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Current Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-background max-w-md w-full" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">New Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-background max-w-md w-full" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Confirm New Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-background max-w-md w-full" />
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">Two-Factor Authentication</h3>
                <p className="text-xs text-muted-foreground mb-3">Add an extra layer of security to your account.</p>
                <Button variant="outline" size="sm" onClick={() => toast.success("2FA setup initiated.")}>Enable 2FA</Button>
              </div>
              <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
                <Button variant="outline" className="w-full sm:w-auto" onClick={() => toast("Changes cancelled")}>Cancel</Button>
                <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleUpdatePassword}>Update Password</Button>
              </div>
            </div>
          )}

          {activeTab === "Notifications" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Notification Preferences</h2>
              {[
                { label: "Email Notifications", desc: "Receive email about attendance alerts" },
                { label: "Push Notifications", desc: "Browser push notifications for new events" },
                { label: "Assignment Reminders", desc: "Get reminded about upcoming due dates" },
                { label: "Student Enrollment", desc: "Notify when new students are enrolled" },
                { label: "System Updates", desc: "Receive system maintenance notifications" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div className="pr-4">
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" defaultChecked className="sr-only peer" onChange={(e) => toast(`Preference ${item.label} set to ${e.target.checked}`)} />
                    <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-card after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Appearance" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
              <div>
                <p className="text-sm font-medium text-foreground mb-3">Theme</p>
                <div className="flex flex-wrap gap-3">
                  {["Light", "Dark", "System"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        theme === t
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-muted-foreground border-border hover:bg-muted"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground mb-3">Font Size</p>
                <div className="flex flex-wrap gap-3">
                  {["Small", "Medium", "Large"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setFontSize(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        fontSize === size
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-muted-foreground border-border hover:bg-muted"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "Language" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Language & Region</h2>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Language</label>
                <select className="w-full max-w-md px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground" onChange={(e) => toast(`Language set to ${e.target.value}`)}>
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>Arabic</option>
                  <option>Hindi</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Timezone</label>
                <select className="w-full max-w-md px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground" onChange={(e) => toast(`Timezone set to ${e.target.value}`)}>
                  <option>UTC-05:00 Eastern Time</option>
                  <option>UTC+00:00 GMT</option>
                  <option>UTC+05:30 India</option>
                  <option>UTC+08:00 Singapore</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Date Format</label>
                <select className="w-full max-w-md px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground" onChange={(e) => toast(`Date format set to ${e.target.value}`)}>
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === "Privacy" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Privacy Settings</h2>
              {[
                { label: "Profile Visibility", desc: "Allow other staff to view your profile" },
                { label: "Activity Status", desc: "Show when you're online" },
                { label: "Data Analytics", desc: "Help improve Edu Manage with usage data" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div className="pr-4">
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" defaultChecked className="sr-only peer" onChange={(e) => toast(`Privacy: ${item.label} set to ${e.target.checked}`)} />
                    <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-card after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                  </label>
                </div>
              ))}
              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-semibold text-destructive mb-2">Danger Zone</h3>
                <p className="text-xs text-muted-foreground mb-3">Permanently delete your account and all data.</p>
                <Button variant="outline" size="sm" className="text-destructive border-destructive/30 hover:bg-destructive/10" onClick={() => setIsDeleteOpen(true)}>
                  Delete Account
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your account
              and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteAccount} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Settings;
