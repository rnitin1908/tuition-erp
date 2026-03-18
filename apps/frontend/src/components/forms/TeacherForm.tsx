import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import api from '@/lib/api';

const teacherSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email().optional().or(z.literal('')), // Optional email if needed
  centerId: z.string().min(1, 'Center is required'),
  subjects: z.string().min(1, 'At least one subject is required'), // Comma separated for simplicity first
  qualifications: z.string().optional(),
  experience: z.preprocess((val) => Number(val), z.number().min(0)).optional(),
  salary: z.preprocess((val) => Number(val), z.number().min(0)).optional(),
  joinDate: z.string().optional(),
});

export type TeacherFormData = z.infer<typeof teacherSchema>;

interface TeacherFormProps {
  initialData?: any;
  onSubmit: (data: TeacherFormData) => Promise<void>;
  isLoading: boolean;
  onCancel: () => void;
  isEdit?: boolean;
}

export function TeacherForm({
  initialData,
  onSubmit,
  isLoading,
  onCancel,
  isEdit,
}: TeacherFormProps) {
  const [centers, setCenters] = useState<any[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TeacherFormData>({
    resolver: zodResolver(teacherSchema),
    defaultValues: initialData || {
      name: '',
      phone: '',
      email: '',
      centerId: '',
      subjects: '',
      qualifications: '',
      experience: 0,
      salary: 0,
      joinDate: new Date().toISOString().split('T')[0],
    },
  });

  useEffect(() => {
    const fetchCenters = async () => {
      try {
        const res = await api.get('/centers');
        setCenters(res.data.data || []);
      } catch (error) {
        console.error('Failed to fetch centers');
      }
    };
    fetchCenters();
  }, []);

  const handleFormSubmit = (data: TeacherFormData) => {
    // Transform comma separated subjects to array if backend expects array, but Zod schema here is string.
    // However, the backend model expects `subjects: [String]`.
    // So we might need to transform it *before* passing to parent onSubmit, or change Zod.
    // Let's keep Zod as string for input, but component prop `onSubmit` likely expects the shape matching backend?
    // Wait, the `TeacherFormData` type is inferred from Zod.
    // If I change Zod to `z.array(z.string())`, I need a different input handling.
    // For now I will pass the data as is, and let the parent or the `api.post` call handle transformation?
    // No, `react-hook-form` passes `TeacherFormData`.
    // I should probably handle the transformation here or use a better input.
    // Let's stick to string in form, and the caller (TeachersPage) can modify it?
    // Or better, let's update Zod validation to allow string but transform it? Zod `transform`?
    // Simpler: Just pass the string and let the backend (or separate logic) split it?
    // Actually, `TeachersPage` will receive `TeacherFormData`.
    // I'll update the `submit` logic in `TeachersPage` to split the string.
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">
          Full Name <span className="text-red-500">*</span>
        </Label>
        <Input id="name" placeholder="John Doe" {...register('name')} />
        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone <span className="text-red-500">*</span>
          </Label>
          <Input id="phone" placeholder="1234567890" {...register('phone')} />
          {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="centerId">
            Center <span className="text-red-500">*</span>
          </Label>
          <select
            id="centerId"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
            {...register('centerId')}
          >
            <option value="">Select Center</option>
            {centers.map((center) => (
              <option key={center._id} value={center._id}>
                {center.centerName}
              </option>
            ))}
          </select>
          {errors.centerId && <p className="text-xs text-red-500">{errors.centerId.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subjects">
          Subjects (comma separated) <span className="text-red-500">*</span>
        </Label>
        <Input id="subjects" placeholder="Math, Physics, Chemistry" {...register('subjects')} />
        {errors.subjects && <p className="text-xs text-red-500">{errors.subjects.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="qualifications">Qualifications</Label>
          <Input
            id="qualifications"
            placeholder="M.Sc. Mathematics"
            {...register('qualifications')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="experience">Experience (Years)</Label>
          <Input id="experience" type="number" {...register('experience')} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="salary">Salary</Label>
          <Input id="salary" type="number" {...register('salary')} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="joinDate">Join Date</Label>
          <Input id="joinDate" type="date" {...register('joinDate')} />
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading
            ? isEdit
              ? 'Updating...'
              : 'Creating...'
            : isEdit
              ? 'Update Teacher'
              : 'Add Teacher'}
        </Button>
      </div>
    </form>
  );
}
