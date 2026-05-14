import { useState } from "react";
import { Search, Plus, Filter, Download, Trash2, Edit, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import { Label } from "@/components/ui/label";
import { useData } from "@/context/DataContext";
import { api } from "@/lib/api";

const Students = () => {
  const { students, setStudents, setAttendanceData, user } = useData();
  const isAdmin = user?.role === "admin";
  const [search, setSearch] = useState("");
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    name: "", grade: "", section: "", gender: "Male", contact: "", status: "Active"
  });

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = async () => {
    if (!formData.name || !formData.grade) return toast.error("Name and Grade are required.");
    try {
      const newStudentData = {
        name: formData.name,
        grade: Number(formData.grade),
        section: formData.section || "A",
        gender: formData.gender,
        contact: formData.contact,
        status: formData.status
      };
      const savedStudent = await api.addStudent(newStudentData);
      setStudents([...students, savedStudent]);
      
      // Update attendance data as well
      setAttendanceData(prev => [...prev, {
        id: savedStudent.id,
        studentId: savedStudent.id,
        name: savedStudent.name,
        grade: savedStudent.grade,
        status: "Present" as const
      }]);

      setIsAddOpen(false);
      toast.success("Student added successfully");
      setFormData({ name: "", grade: "", section: "", gender: "Male", contact: "", status: "Active" });
    } catch (error) {
      toast.error("Failed to add student");
    }
  };

  const handleEdit = async () => {
    if (!formData.name || !formData.grade) return toast.error("Name and Grade are required.");
    try {
      const updatedData = { ...formData, grade: Number(formData.grade) };
      const savedStudent = await api.updateStudent(selectedStudent.id, updatedData);
      setStudents(students.map(s => s.id === selectedStudent.id ? savedStudent : s));
      
      // Update attendance data as well
      setAttendanceData(prev => prev.map(a => a.id === selectedStudent.id ? {
        ...a,
        name: savedStudent.name,
        grade: savedStudent.grade
      } : a));

      setIsEditOpen(false);
      toast.success("Student updated successfully");
    } catch (error) {
      toast.error("Failed to update student");
    }
  };

  const handleDelete = async () => {
    try {
      await api.deleteStudent(selectedStudent.id);
      setStudents(students.filter(s => s.id !== selectedStudent.id));
      
      // Update attendance data as well
      setAttendanceData(prev => prev.filter(a => a.id !== selectedStudent.id));

      setIsDeleteOpen(false);
      toast.success("Student deleted successfully");
    } catch (error) {
      toast.error("Failed to delete student");
    }
  };

  const openEditModal = (student: any) => {
    setSelectedStudent(student);
    setFormData({ ...student, grade: student.grade.toString() });
    setIsEditOpen(true);
  };

  const openDeleteModal = (student: any) => {
    setSelectedStudent(student);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Students</h1>
          <p className="text-sm text-muted-foreground">Manage all student records</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2" onClick={() => toast("Exporting student data...")}>
            <Download className="w-4 h-4" /> Export
          </Button>
          {isAdmin && (
            <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => {
              setFormData({ name: "", grade: "", section: "", gender: "Male", contact: "", status: "Active" });
              setIsAddOpen(true);
            }}>
              <Plus className="w-4 h-4" /> Add Student
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search students..." className="pl-10 bg-card" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" size="sm" className="gap-2 w-full sm:w-auto" onClick={() => toast("Filters opened")}>
          <Filter className="w-4 h-4" /> Filter
        </Button>
      </div>

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">ID</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Name</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Grade</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Section</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Gender</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Contact</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 text-sm text-muted-foreground">{s.id}</td>
                  <td className="px-5 py-3 text-sm font-medium text-foreground">{s.name}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{s.grade}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{s.section}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{s.gender}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{s.contact}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      s.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                    }`}>{s.status}</span>
                  </td>
                  <td className="px-5 py-3 flex gap-2">
                    <Button variant="outline" size="sm" className="text-xs h-7 px-3" onClick={() => toast(`Viewing details for ${s.name}`)}>
                      <Eye className="w-3.5 h-3.5 mr-1" /> View
                    </Button>
                    {isAdmin && (
                      <>
                        <Button size="sm" className="text-xs h-7 px-3 bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => openEditModal(s)}>
                          <Edit className="w-3.5 h-3.5 mr-1" /> Edit
                        </Button>
                        <Button variant="outline" size="sm" className="text-xs h-7 px-3 text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20" onClick={() => openDeleteModal(s)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-muted-foreground">No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
            <DialogDescription>Fill in the details to add a new student to the system.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Full Name</Label>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Enter student name" />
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
              <Label>Contact Email</Label>
              <Input type="email" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} placeholder="student@example.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Gender</Label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="grid gap-2">
                <Label>Status</Label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Student</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Student Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
            <DialogDescription>Update the information for this student record.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Full Name</Label>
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
              <Label>Contact Email</Label>
              <Input type="email" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Gender</Label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="grid gap-2">
                <Label>Status</Label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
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
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {selectedStudent?.name}'s record.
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

export default Students;
