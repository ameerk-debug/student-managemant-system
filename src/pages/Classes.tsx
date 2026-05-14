import { useState } from "react";
import { Plus, Users, Clock, Edit, Trash2 } from "lucide-react";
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

const Classes = () => {
  const { classesData, setClassesData, user } = useData();
  const isAdmin = user?.role === "admin";
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    name: "", grade: "", section: "", teacher: "", students: "", schedule: ""
  });

  const handleAdd = async () => {
    if (!formData.name || !formData.grade || !formData.teacher) {
      return toast.error("Name, Grade, and Teacher are required.");
    }
    try {
      const newClassData = {
        name: formData.name,
        grade: Number(formData.grade),
        section: formData.section || "A",
        teacher: formData.teacher,
        students: Number(formData.students) || 0,
        schedule: formData.schedule || "TBD"
      };
      const savedClass = await api.addClass(newClassData);
      setClassesData([...classesData, savedClass]);
      setIsAddOpen(false);
      toast.success("Class added successfully");
      setFormData({ name: "", grade: "", section: "", teacher: "", students: "", schedule: "" });
    } catch (error) {
      toast.error("Failed to add class");
    }
  };

  const handleEdit = async () => {
    if (!formData.name || !formData.grade || !formData.teacher) {
      return toast.error("Name, Grade, and Teacher are required.");
    }
    try {
      const updatedData = { 
        ...formData, 
        grade: Number(formData.grade),
        students: Number(formData.students)
      };
      const savedClass = await api.updateClass(selectedClass.id, updatedData);
      setClassesData(classesData.map(c => c.id === selectedClass.id ? savedClass : c));
      setIsEditOpen(false);
      toast.success("Class updated successfully");
    } catch (error) {
      toast.error("Failed to update class");
    }
  };

  const handleDelete = async () => {
    try {
      await api.deleteClass(selectedClass.id);
      setClassesData(classesData.filter(c => c.id !== selectedClass.id));
      setIsDeleteOpen(false);
      toast.success("Class deleted successfully");
    } catch (error) {
      toast.error("Failed to delete class");
    }
  };

  const openEditModal = (cls: any) => {
    setSelectedClass(cls);
    setFormData({ 
      ...cls, 
      grade: cls.grade.toString(),
      students: cls.students.toString()
    });
    setIsEditOpen(true);
  };

  const openDeleteModal = (cls: any) => {
    setSelectedClass(cls);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Classes</h1>
          <p className="text-sm text-muted-foreground">Manage class schedules and assignments</p>
        </div>
        {isAdmin && (
          <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => {
            setFormData({ name: "", grade: "", section: "", teacher: "", students: "", schedule: "" });
            setIsAddOpen(true);
          }}>
            <Plus className="w-4 h-4" /> Add Class
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {classesData.map((cls) => (
          <div key={cls.id} className="bg-card rounded-xl shadow-sm border border-border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-base font-semibold text-foreground">{cls.name}</h3>
                <p className="text-xs text-muted-foreground">Grade {cls.grade} - Section {cls.section}</p>
              </div>
              <div className="flex gap-1">
                {isAdmin && (
                  <>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => openEditModal(cls)}>
                      <Edit className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-6 w-6 hover:text-destructive hover:bg-destructive/10" onClick={() => openDeleteModal(cls)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </>
                )}
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                <span>{cls.teacher}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                <span>{cls.students} Students</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                <span>{cls.schedule}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => toast(`Viewing details for ${cls.name}`)}>View Details</Button>
              <Button size="sm" className="flex-1 text-xs bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => toast(`Managing ${cls.name}`)}>Manage</Button>
            </div>
          </div>
        ))}
        {classesData.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground bg-card rounded-xl border border-border">
            No classes found. Add one to get started.
          </div>
        )}
      </div>

      {/* Add Class Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Class</DialogTitle>
            <DialogDescription>Enter the details for the new class session.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Class Name</Label>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Mathematics" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Grade</Label>
                <Input type="number" value={formData.grade} onChange={(e) => setFormData({ ...formData, grade: e.target.value })} placeholder="10" />
              </div>
              <div className="grid gap-2">
                <Label>Section</Label>
                <Input value={formData.section} onChange={(e) => setFormData({ ...formData, section: e.target.value })} placeholder="A" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Teacher</Label>
              <Input value={formData.teacher} onChange={(e) => setFormData({ ...formData, teacher: e.target.value })} placeholder="Mr. Smith" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Students Count</Label>
                <Input type="number" value={formData.students} onChange={(e) => setFormData({ ...formData, students: e.target.value })} placeholder="30" />
              </div>
              <div className="grid gap-2">
                <Label>Schedule</Label>
                <Input value={formData.schedule} onChange={(e) => setFormData({ ...formData, schedule: e.target.value })} placeholder="Mon, Wed - 9:00 AM" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Class</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Class Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Class</DialogTitle>
            <DialogDescription>Modify the class details and schedule.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Class Name</Label>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Grade</Label>
                <Input type="number" value={formData.grade} onChange={(e) => setFormData({ ...formData, grade: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <Label>Section</Label>
                <Input value={formData.section} onChange={(e) => setFormData({ ...formData, section: e.target.value })} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Teacher</Label>
              <Input value={formData.teacher} onChange={(e) => setFormData({ ...formData, teacher: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Students Count</Label>
                <Input type="number" value={formData.students} onChange={(e) => setFormData({ ...formData, students: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <Label>Schedule</Label>
                <Input value={formData.schedule} onChange={(e) => setFormData({ ...formData, schedule: e.target.value })} />
              </div>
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
              This will permanently delete the {selectedClass?.name} class.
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

export default Classes;
