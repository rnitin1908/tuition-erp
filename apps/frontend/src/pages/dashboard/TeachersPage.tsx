import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Phone } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { TeacherDialog } from '@/components/dialogs/TeacherDialog';
import { TeacherFormData } from '@/components/forms/TeacherForm';
import api from '@/lib/api';

interface Teacher {
  _id: string;
  name: string;
  phone: string;
  subjects: string[];
  centerId?: {
    _id: string;
    centerName: string;
  };
  qualifications: string;
  experience: number;
  salary: number;
  joinDate: string;
  isActive: boolean;
}

export function TeachersPage() {
  const [search, setSearch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | undefined>(undefined);

  const queryClient = useQueryClient();

  const { data: teachers = [], isLoading } = useQuery({
    queryKey: ['teachers', search],
    queryFn: async () => {
      const res = await api.get(`/teachers?search=${search}`);
      return res.data.data || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: TeacherFormData) => {
      // Transform comma separated subjects string to array
      const payload = {
        ...data,
        subjects: data.subjects
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s),
      };
      await api.post('/teachers', payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      toast.success('Teacher added successfully');
      setIsDialogOpen(false);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to add teacher');
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: TeacherFormData) => {
      if (!selectedTeacher) return;

      const payload = {
        ...data,
        subjects: data.subjects
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s),
      };
      await api.put(`/teachers/${selectedTeacher._id}`, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      toast.success('Teacher updated successfully');
      setIsDialogOpen(false);
      setSelectedTeacher(undefined);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update teacher');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/teachers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      toast.success('Teacher deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete teacher');
    },
  });

  const handleCreate = () => {
    setSelectedTeacher(undefined);
    setIsDialogOpen(true);
  };

  const handleEdit = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleFormSubmit = async (data: TeacherFormData) => {
    if (selectedTeacher) {
      await updateMutation.mutateAsync(data);
    } else {
      await createMutation.mutateAsync(data);
    }
  };

  // Transform teacher data to form data format (subjects array -> string)
  const initialFormData: any = selectedTeacher
    ? {
        name: selectedTeacher.name,
        phone: selectedTeacher.phone,
        centerId:
          typeof selectedTeacher.centerId === 'object'
            ? selectedTeacher.centerId?._id
            : selectedTeacher.centerId || '',
        subjects: selectedTeacher.subjects.join(', '),
        qualifications: selectedTeacher.qualifications,
        experience: selectedTeacher.experience,
        salary: selectedTeacher.salary,
        joinDate: selectedTeacher.joinDate
          ? new Date(selectedTeacher.joinDate).toISOString().split('T')[0]
          : '',
      }
    : undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Teachers</h2>
          <p className="text-muted-foreground">Manage teaching staff and assignments</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Teacher
        </Button>
      </div>

      {/* Stats - Placeholder */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teachers.length}</div>
            <p className="text-xs text-muted-foreground">Registered staff</p>
          </CardContent>
        </Card>
      </div>

      {/* Teachers List */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search teachers by name or subject..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Center</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Subjects</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Experience</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Contact</th>
                  <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center">
                      Loading teachers...
                    </td>
                  </tr>
                ) : teachers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                      No teachers found. Click "Add Teacher" to create one.
                    </td>
                  </tr>
                ) : (
                  teachers.map((teacher: Teacher, index: number) => (
                    <motion.tr
                      key={teacher._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="px-4 py-3">
                        <div className="font-medium">{teacher.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {teacher.qualifications}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm">{teacher.centerId?.centerName || '-'}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {teacher.subjects.map((subject) => (
                            <span
                              key={subject}
                              className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm">{teacher.experience} years</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1 text-sm">
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {teacher.phone}
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(teacher)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(teacher._id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <TeacherDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={initialFormData}
        isLoading={createMutation.isPending || updateMutation.isPending}
        title={selectedTeacher ? 'Edit Teacher' : 'Add Teacher'}
      />
    </div>
  );
}
