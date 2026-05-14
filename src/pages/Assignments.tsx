import { useState } from "react";
import { Plus, FileText, Calendar, Edit, Trash2 } from "lucide-react";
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
import { api } from "@/lib/api";

const Assignments = () => {
  const { assignments, setAssignments, user } = useData();
  const isAdmin = user?.role === "admin";
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    title: "", class: "", dueDate: "", submissions: "", total: "", status: "Active"
  });

  const handleAdd = async () => {
    if (!formData.title || !formData.class || !formData.dueDate) {
      return toast.error("Title, Class, and Due Date are required.");
    }
    try {
      const newAssignmentData = {
        title: formData.title,
        class: formData.class,
        dueDate: formData.dueDate,
        submissions: Number(formData.submissions) || 0,
        total: Number(formData.total) || 0,
        status: formData.status
      };
      const savedAssignment = await api.addAssignment(newAssignmentData);
      setAssignments([...assignments, savedAssignment]);
      setIsAddOpen(false);
      toast.success("Assignment created successfully");
      setFormData({ title: "", class: "", dueDate: "", submissions: "", total: "", status: "Active" });
    } catch (error) {
      toast.error("Failed to create assignment");
    }
  };

  const handleEdit = async () => {
    if (!formData.title || !formData.class || !formData.dueDate) {
      return toast.error("Title, Class, and Due Date are required.");
    }
    try {
      const updatedData = { 
        ...formData,
        submissions: Number(formData.submissions),
        total: Number(formData.total)
      };
      const savedAssignment = await api.updateAssignment(selectedAssignment.id, updatedData);
      setAssignments(assignments.map(a => a.id === selectedAssignment.id ? savedAssignment : a));
      setIsEditOpen(false);
      toast.success("Assignment updated successfully");
    } catch (error) {
      toast.error("Failed to update assignment");
    }
  };

  const handleDelete = async () => {
    try {
      await api.deleteAssignment(selectedAssignment.id);
      setAssignments(assignments.filter(a => a.id !== selectedAssignment.id));
      setIsDeleteOpen(false);
      toast.success("Assignment deleted successfully");
    } catch (error) {
      toast.error("Failed to delete assignment");
    }
  };

  const openEditModal = (a: any) => {
    setSelectedAssignment(a);
    setFormData({ 
      ...a,
      submissions: a.submissions.toString(),
      total: a.total.toString()
    });
    setIsEditOpen(true);
  };

  const openDeleteModal = (a: any) => {
    setSelectedAssignment(a);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
          <p className="text-sm text-muted-foreground">Create and manage assignments</p>
        </div>
        {isAdmin && (
          <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => {
            setFormData({ title: "", class: "", dueDate: "", submissions: "0", total: "30", status: "Active" });
            setIsAddOpen(true);
          }}>
            <Plus className="w-4 h-4" /> New Assignment
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assignments.map((a) => {
          const progress = a.total > 0 ? Math.round((a.submissions / a.total) * 100) : 0;
          return (
            <div key={a.id} className="bg-card rounded-xl shadow-sm border border-border p-5 hover:shadow-md transition-shadow relative group">
              <div className="absolute top-4 right-4 flex opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                {isAdmin && (
                  <>
                    <Button variant="ghost" size="icon" className="h-7 w-7 bg-background/50 hover:bg-background" onClick={() => openEditModal(a)}>
                      <Edit className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 bg-background/50 hover:bg-destructive/10 hover:text-destructive" onClick={() => openDeleteModal(a)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </>
                )}
              </div>

              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-3 pr-16">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5 shrink-0">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{a.title}</h3>
                    <p className="text-xs text-muted-foreground">{a.class}</p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${
                  a.status === "Completed" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
                }`}>{a.status}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <Calendar className="w-3 h-3" />
                <span>Due: {a.dueDate}</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Submissions</span>
                  <span className="font-medium text-foreground">{a.submissions}/{a.total}</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          );
        })}
        {assignments.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground bg-card rounded-xl border border-border">
            No assignments found. Add one to get started.
          </div>
        )}
      </div>

      {/* Add Assignment Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Assignment</DialogTitle>
            <DialogDescription>Provide details for the new student assignment.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Assignment Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Algebra Homework Ch. 5" />
            </div>
            <div className="grid gap-2">
              <Label>Class</Label>
              <Input value={formData.class} onChange={(e) => setFormData({ ...formData, class: e.target.value })} placeholder="e.g. Mathematics - Grade 10A" />
            </div>
            <div className="grid gap-2">
              <Label>Due Date</Label>
              <Input value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} placeholder="e.g. Mar 1, 2026" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Current Submissions</Label>
                <Input type="number" value={formData.submissions} onChange={(e) => setFormData({ ...formData, submissions: e.target.value })} placeholder="0" />
              </div>
              <div className="grid gap-2">
                <Label>Total Students</Label>
                <Input type="number" value={formData.total} onChange={(e) => setFormData({ ...formData, total: e.target.value })} placeholder="30" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Status</Label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Create Assignment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Assignment Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Assignment</DialogTitle>
            <DialogDescription>Update the assignment criteria and deadlines.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Assignment Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Class</Label>
              <Input value={formData.class} onChange={(e) => setFormData({ ...formData, class: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Due Date</Label>
              <Input value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Current Submissions</Label>
                <Input type="number" value={formData.submissions} onChange={(e) => setFormData({ ...formData, submissions: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <Label>Total Students</Label>
                <Input type="number" value={formData.total} onChange={(e) => setFormData({ ...formData, total: e.target.value })} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Status</Label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button onClick={handleEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{selectedAssignment?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
};

export default Assignments;
