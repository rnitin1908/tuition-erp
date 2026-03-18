import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Users, Calendar } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BatchDialog } from '@/components/dialogs/BatchDialog';
import { BatchFormData } from '@/components/forms/BatchForm';
import api from '@/lib/api';

interface Batch {
  _id: string;
  name: string;
  subject: string;
  teacherId?: {
    _id: string;
    name: string;
  };
  centerId?: {
    _id: string;
    centerName: string;
  };
  capacity: number;
  enrolledStudents: number;
  fees: number;
  startDate: string;
  endDate?: string;
  schedule: Array<{
    day: string;
    startTime: string;
    endTime: string;
  }>;
  isActive: boolean;
}

export function BatchesPage() {
  const [search, setSearch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<Batch | undefined>(undefined);

  const queryClient = useQueryClient();

  // Fetch batches
  const { data: batches = [], isLoading } = useQuery({
    queryKey: ['batches', search],
    queryFn: async () => {
      const res = await api.get(`/batches?search=${search}`);
      return res.data.data || [];
    },
  });

  // Create batch
  const createMutation = useMutation({
    mutationFn: async (data: BatchFormData) => {
      await api.post('/batches', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      toast.success('Batch created successfully');
      setIsDialogOpen(false);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create batch');
    },
  });

  // Update batch
  const updateMutation = useMutation({
    mutationFn: async (data: BatchFormData) => {
      if (!selectedBatch) return;
      await api.put(`/batches/${selectedBatch._id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      toast.success('Batch updated successfully');
      setIsDialogOpen(false);
      setSelectedBatch(undefined);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update batch');
    },
  });

  // Delete batch
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/batches/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      toast.success('Batch deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete batch');
    },
  });

  const handleCreate = () => {
    setSelectedBatch(undefined);
    setIsDialogOpen(true);
  };

  const handleEdit = (batch: Batch) => {
    setSelectedBatch(batch);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this batch?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleFormSubmit = async (data: BatchFormData) => {
    if (selectedBatch) {
      await updateMutation.mutateAsync(data);
    } else {
      await createMutation.mutateAsync(data);
    }
  };

  const initialFormData: any = selectedBatch
    ? {
        name: selectedBatch.name,
        subject: selectedBatch.subject,
        centerId: selectedBatch.centerId?._id || '',
        teacherId: selectedBatch.teacherId?._id || '',
        capacity: selectedBatch.capacity,
        fees: selectedBatch.fees,
        startDate: selectedBatch.startDate
          ? new Date(selectedBatch.startDate).toISOString().split('T')[0]
          : '',
        endDate: selectedBatch.endDate
          ? new Date(selectedBatch.endDate).toISOString().split('T')[0]
          : undefined,
        schedule: selectedBatch.schedule,
      }
    : undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Batches</h2>
          <p className="text-muted-foreground">Manage class batches and schedules</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Create Batch
        </Button>
      </div>

      {/* Stats - Placeholder for now, could be dynamic */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{batches.length}</div>
            <p className="text-xs text-muted-foreground">Across all subjects</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search batches..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-8 text-center">Loading batches...</div>
          ) : batches.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              No batches found. Click "Create Batch" to add one.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {batches.map((batch: Batch, index: number) => (
                <motion.div
                  key={batch._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{batch.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{batch.subject}</p>
                          {batch.centerId && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {batch.centerId.centerName}
                            </p>
                          )}
                        </div>
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${
                            batch.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {batch.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 flex-1 flex flex-col">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Users className="h-4 w-4" />
                          Students
                        </span>
                        <span className="font-medium">
                          {batch.enrolledStudents || 0} / {batch.capacity}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Monthly Fees</span>
                        <span className="font-semibold">₹{batch.fees?.toLocaleString()}</span>
                      </div>

                      {batch.schedule && batch.schedule.length > 0 && (
                        <div className="space-y-1 mt-2">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            Schedule
                          </div>
                          {batch.schedule.slice(0, 2).map((slot, idx) => (
                            <div key={idx} className="text-xs text-muted-foreground">
                              {slot.day}: {slot.startTime} - {slot.endTime}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex gap-2 pt-4 mt-auto">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleEdit(batch)}
                        >
                          <Edit className="mr-1 h-3 w-3" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(batch._id)}>
                          <Trash2 className="h-3 w-3 text-red-600" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <BatchDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={initialFormData}
        isLoading={createMutation.isPending || updateMutation.isPending}
        title={selectedBatch ? 'Edit Batch' : 'Create Batch'}
      />
    </div>
  );
}
