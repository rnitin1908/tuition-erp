import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, MapPin } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CenterDialog } from '@/components/dialogs/CenterDialog';
import { CenterFormData } from '@/components/forms/CenterForm';
import api from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

interface Center {
  _id: string;
  centerName: string;
  contactEmail?: string;
  contactPhone?: string;
  address: {
    city: string;
    state: string;
    pincode: string;
    street?: string;
    country: string;
  };
  isActive: boolean;
  createdAt: string;
}

export function CentersPage() {
  const [search, setSearch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState<Center | undefined>(undefined);

  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  // Fetch centers
  const { data: centers = [], isLoading } = useQuery({
    queryKey: ['centers', search],
    queryFn: async () => {
      const res = await api.get(`/centers?search=${search}`);
      return res.data.data || [];
    },
  });

  // Create center
  const createMutation = useMutation({
    mutationFn: async (data: CenterFormData & { ownerId: string }) => {
      console.log({data});
      
      await api.post('/centers', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['centers'] });
      toast.success('Center created successfully');
      setIsDialogOpen(false);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create center');
    },
  });

  // Update center
  const updateMutation = useMutation({
    mutationFn: async (data: CenterFormData) => {
      if (!selectedCenter) return;
      await api.put(`/centers/${selectedCenter._id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['centers'] });
      toast.success('Center updated successfully');
      setIsDialogOpen(false);
      setSelectedCenter(undefined);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update center');
    },
  });

  // Delete center
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/centers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['centers'] });
      toast.success('Center deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete center');
    },
  });

  const handleCreate = () => {
    setSelectedCenter(undefined);
    setIsDialogOpen(true);
  };

  const handleEdit = (center: Center) => {
    setSelectedCenter(center);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this center?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleFormSubmit = async (data: CenterFormData) => {
    if (selectedCenter) {
      await updateMutation.mutateAsync(data);
    } else {
      if (!user) {
        toast.error('You must be logged in to create a center.');
        return;
      }
      await createMutation.mutateAsync({ ...data, ownerId: user.id });
    }
  };

  const initialFormData: CenterFormData | undefined = selectedCenter
    ? {
        centerName: selectedCenter.centerName,
        contactEmail: selectedCenter.contactEmail || '',
        contactPhone: selectedCenter.contactPhone || '',
        address: {
          street: selectedCenter.address?.street || '',
          city: selectedCenter.address?.city || '',
          state: selectedCenter.address?.state || '',
          pincode: selectedCenter.address?.pincode || '',
          country: selectedCenter.address?.country || 'India',
        },
      }
    : undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Centers</h2>
          <p className="text-muted-foreground">Manage tuition centers and branches</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Center
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search centers..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
              <p className="text-muted-foreground col-span-full text-center py-8">
                Loading centers...
              </p>
            ) : centers.length === 0 ? (
              <p className="text-muted-foreground col-span-full text-center py-8">
                No centers found.
              </p>
            ) : (
              centers.map((center: Center, index: number) => (
                <motion.div
                  key={center._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card key={center._id} className="h-full">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-lg font-medium">{center.centerName}</CardTitle>
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                        <p>
                          {center.address.city}, {center.address.state}
                        </p>
                        {center.contactEmail && <p>{center.contactEmail}</p>}
                        {center.contactPhone && <p>{center.contactPhone}</p>}
                      </div>
                      <div className="mt-6 flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(center)}>
                          <Edit className="h-4 w-4 mr-2" /> Edit
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(center._id)}>
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <CenterDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={initialFormData}
        isLoading={createMutation.isPending || updateMutation.isPending}
        title={selectedCenter ? 'Edit Center' : 'Add Center'}
      />
    </div>
  );
}
