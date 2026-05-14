import { useState } from "react";
import { Calendar, FlaskConical, Plus, Edit, Trash2 } from "lucide-react";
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

const UpcomingEvents = () => {
  const { events, setEvents, user } = useData();
  const isAdmin = user?.role === "admin";
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [formData, setFormData] = useState({ title: "", date: "" });

  const handleAdd = async () => {
    if (!formData.title || !formData.date) return toast.error("Title and Date are required.");
    try {
      const newEventData = {
        title: formData.title,
        date: formData.date,
        color: "text-primary"
      };
      const savedEvent = await api.addEvent(newEventData);
      setEvents([...events, savedEvent]);
      setIsAddOpen(false);
      setFormData({ title: "", date: "" });
      toast.success("Event added successfully");
    } catch (error) {
      toast.error("Failed to add event");
    }
  };

  const handleEdit = async () => {
    if (!formData.title || !formData.date) return toast.error("Title and Date are required.");
    try {
      const savedEvent = await api.updateEvent(selectedEvent.id, formData);
      setEvents(events.map(e => e.id === selectedEvent.id ? savedEvent : e));
      setIsEditOpen(false);
      toast.success("Event updated successfully");
    } catch (error) {
      toast.error("Failed to update event");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteEvent(id);
      setEvents(events.filter(e => e.id !== id));
      toast.success("Event deleted");
    } catch (error) {
      toast.error("Failed to delete event");
    }
  };

  const openEditModal = (event: any) => {
    setSelectedEvent(event);
    setFormData({ title: event.title, date: event.date });
    setIsEditOpen(true);
  };

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-5 w-full lg:w-72 shrink-0 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-foreground">Upcoming Events</h3>
        {isAdmin && (
          <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => {
            setFormData({ title: "", date: "" });
            setIsAddOpen(true);
          }}>
            <Plus className="w-4 h-4" />
          </Button>
        )}
      </div>
      
      <div className="space-y-4 flex-1">
        {events.map((event) => (
          <div key={event.id} className="flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className={`w-4 h-4 ${event.color}`} />
              </div>
              <p className="text-sm font-medium text-foreground">{event.title}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-primary font-medium">{event.date}</span>
              <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                {isAdmin && (
                  <>
                    <button onClick={() => openEditModal(event)} className="text-muted-foreground hover:text-primary p-1 rounded">
                      <Edit className="w-3 h-3" />
                    </button>
                    <button onClick={() => handleDelete(event.id)} className="text-destructive hover:bg-destructive/10 p-1 rounded">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
        {events.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-4">No upcoming events</p>
        )}
      </div>

      {/* Add Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Event</DialogTitle>
            <DialogDescription>Add a new event to the dashboard calendar.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Event Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Science Fair" />
            </div>
            <div className="grid gap-2">
              <Label>Date/Time</Label>
              <Input value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} placeholder="e.g. Tomorrow" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Event</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Event</DialogTitle>
            <DialogDescription>Update the event details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Event Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Date/Time</Label>
              <Input value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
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

export default UpcomingEvents;
