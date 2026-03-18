import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import api from '@/lib/api';

const studentSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  parentName: z.string().min(2, 'Parent name is required'),
  parentPhone: z.string().min(10, 'Parent phone number must be at least 10 digits'),
  parentEmail: z.string().email('Invalid email address').optional().or(z.literal('')),
  grade: z.string().optional(),
  rollNumber: z.string().optional(),
  admissionDate: z.string().optional(),
  dateOfBirth: z.string().optional(),
  address: z.string().optional(),
  batchId: z.string().optional(),
  centerId: z.string().optional(),
});

export type StudentFormData = z.infer<typeof studentSchema>;

interface StudentFormProps {
  initialData?: StudentFormData;
  onSubmit: (data: StudentFormData) => Promise<void>;
  isLoading: boolean;
  onCancel: () => void;
  isEdit?: boolean;
}

export function StudentForm({
  initialData,
  onSubmit,
  isLoading,
  onCancel,
  isEdit,
}: StudentFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: initialData || {
      name: '',
      email: '',
      phone: '',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
      grade: '',
      rollNumber: '',
      admissionDate: new Date().toISOString().split('T')[0],
      dateOfBirth: '',
      address: '',
      batchId: '',
      centerId: '',
    },
  });

  const [batches, setBatches] = useState<any[]>([]);
  const [centers, setCenters] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const batchRes = await api.get('/batches');
        setBatches(batchRes.data.data || []);
      } catch (err) {
        console.error('Failed to fetch batches');
      }
      // Assuming centers API might exist or will exist
      try {
        const centerRes = await api.get('/centers');
        setCenters(centerRes.data.data || []);
      } catch (err) {
        // fail silently if centers endpoints are not ready
      }
    };
    fetchData();
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">
            Student Name <span className="text-red-500">*</span>
          </Label>
          <Input id="name" placeholder="John Doe" {...register('name')} />
          {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="rollNumber">Roll Number</Label>
          <Input id="rollNumber" placeholder="ST-2024-001" {...register('rollNumber')} />
          {errors.rollNumber && <p className="text-xs text-red-500">{errors.rollNumber.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone Number <span className="text-red-500">*</span>
          </Label>
          <Input id="phone" placeholder="1234567890" {...register('phone')} />
          {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="student@example.com" {...register('email')} />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="parentName">
            Parent Name <span className="text-red-500">*</span>
          </Label>
          <Input id="parentName" placeholder="Parent Name" {...register('parentName')} />
          {errors.parentName && <p className="text-xs text-red-500">{errors.parentName.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="parentPhone">
            Parent Phone <span className="text-red-500">*</span>
          </Label>
          <Input id="parentPhone" placeholder="0987654321" {...register('parentPhone')} />
          {errors.parentPhone && (
            <p className="text-xs text-red-500">{errors.parentPhone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="parentEmail">Parent Email</Label>
        <Input
          id="parentEmail"
          type="email"
          placeholder="parent@example.com"
          {...register('parentEmail')}
        />
        {errors.parentEmail && <p className="text-xs text-red-500">{errors.parentEmail.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input id="address" placeholder="123 Main St" {...register('address')} />
        {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="grade">Grade/Class</Label>
          <Input id="grade" placeholder="10th Grade" {...register('grade')} />
          {errors.grade && <p className="text-xs text-red-500">{errors.grade.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="admissionDate">Admission Date</Label>
          <Input id="admissionDate" type="date" {...register('admissionDate')} />
          {errors.admissionDate && (
            <p className="text-xs text-red-500">{errors.admissionDate.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dateOfBirth">Date of Birth</Label>
        <Input id="dateOfBirth" type="date" {...register('dateOfBirth')} />
        {errors.dateOfBirth && <p className="text-xs text-red-500">{errors.dateOfBirth.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="batchId">Batch</Label>
          <select
            id="batchId"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            {...register('batchId')}
          >
            <option value="">Select Batch</option>
            {batches.map((batch) => (
              <option key={batch._id} value={batch._id}>
                {batch.name}
              </option>
            ))}
          </select>
          {errors.batchId && <p className="text-xs text-red-500">{errors.batchId.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="centerId">Center</Label>
          <select
            id="centerId"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            {...register('centerId')}
          >
            <option value="">Select Center</option>
            {centers.map((center) => (
              <option key={center._id} value={center._id}>
                {center.name}
              </option>
            ))}
          </select>
          {errors.centerId && <p className="text-xs text-red-500">{errors.centerId.message}</p>}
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
              ? 'Update Student'
              : 'Add Student'}
        </Button>
      </div>
    </form>
  );
}
