import { useState } from "react";
import { MessageSquare, Plus, Trash2, Edit } from "lucide-react";
import { useData } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { api } from "@/lib/api";

const Announcements = () => {
  const { announcements, setAnnouncements, user } = useData();
  const isAdmin = user?.role === "admin";
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);
  const [formData, setFormData] = useState({ title: "", description: "" });

  const handleAdd = async () => {
    if (!formData.title || !formData.description) return toast.error("Title and Description are required.");
    try {
      const savedAnnouncement = await api.addAnnouncement(formData);
      setAnnouncements([...announcements, savedAnnouncement]);
      setIsAddOpen(false);
      setFormData({ title: "", description: "" });
      toast.success("Announcement posted successfully");
    } catch (error) {
      toast.error("Failed to post announcement");
    }
  };

  const handleEdit = async () => {
    if (!formData.title || !formData.description) return toast.error("Title and Description are required.");
    try {
      const savedAnnouncement = await api.updateAnnouncement(selectedAnnouncement.id, formData);
      setAnnouncements(announcements.map(a => a.id === selectedAnnouncement.id ? savedAnnouncement : a));
      setIsEditOpen(false);
      toast.success("Announcement updated successfully");
    } catch (error) {
      toast.error("Failed to update announcement");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteAnnouncement(id);
      setAnnouncements(announcements.filter(a => a.id !== id));
      toast.success("Announcement removed");
    } catch (error) {
      toast.error("Failed to remove announcement");
    }
  };

  const openEditModal = (a: any) => {
    setSelectedAnnouncement(a);
    setFormData({ title: a.title, description: a.description });
    setIsEditOpen(true);
  };

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-5 flex-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-foreground">Announcements</h3>
        {isAdmin && (
          <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => {
            setFormData({ title: "", description: "" });
            setIsAddOpen(true);
          }}>
            <Plus className="w-4 h-4" />
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {announcements.map((a) => (
          <div key={a.id} className="flex items-start justify-between group">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
                <MessageSquare className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.description}</p>
              </div>
            </div>
            <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
              {isAdmin && (
                <>
                  <button onClick={() => openEditModal(a)} className="text-muted-foreground hover:text-primary p-1 rounded">
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(a.id)} className="text-destructive hover:bg-destructive/10 p-1 rounded">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
        {announcements.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-6">No announcements posted.</p>
        )}
      </div>

      {/* Add Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Post New Announcement</DialogTitle>
            <DialogDescription>Share important updates with the school community.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Announcement Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Exam Schedule Updated" />
            </div>
            <div className="grid gap-2">
              <Label>Description</Label>
              <Input value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="e.g. New exam schedule posted." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Post Announcement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Announcement</DialogTitle>
            <DialogDescription>Update the announcement details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Announcement Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Description</Label>
              <Input value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button onClick={handleEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Announcements;
