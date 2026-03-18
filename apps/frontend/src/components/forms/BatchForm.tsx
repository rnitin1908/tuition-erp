import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import api from '@/lib/api';

const batchSchema = z.object({
  name: z.string().min(2, 'Batch name is required'),
  subject: z.string().min(2, 'Subject is required'),
  centerId: z.string().min(1, 'Center is required'),
  teacherId: z.string().min(1, 'Teacher is required'),
  capacity: z.preprocess((val) => Number(val), z.number().min(1, 'Capacity must be at least 1')),
  fees: z.preprocess((val) => Number(val), z.number().min(0, 'Fees must be non-negative')),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().optional(),
  schedule: z
    .array(
      z.object({
        day: z.string().min(1, 'Day is required'),
        startTime: z.string().min(1, 'Start time is required'),
        endTime: z.string().min(1, 'End time is required'),
      })
    )
    .min(1, 'At least one schedule slot is required'),
});

export type BatchFormData = z.infer<typeof batchSchema>;

interface BatchFormProps {
  initialData?: any;
  onSubmit: (data: BatchFormData) => Promise<void>;
  isLoading: boolean;
  onCancel: () => void;
  isEdit?: boolean;
}

export function BatchForm({ initialData, onSubmit, isLoading, onCancel, isEdit }: BatchFormProps) {
  const [centers, setCenters] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BatchFormData>({
    resolver: zodResolver(batchSchema),
    defaultValues: initialData || {
      name: '',
      subject: '',
      centerId: '',
      teacherId: '',
      capacity: 30,
      fees: 0,
      startDate: new Date().toISOString().split('T')[0],
      schedule: [{ day: 'Monday', startTime: '09:00', endTime: '10:00' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'schedule',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [centerRes, teacherRes] = await Promise.all([
          api.get('/centers'),
          api.get('/teachers'),
        ]);
        setCenters(centerRes.data.data || []);
        setTeachers(teacherRes.data.data || []);
      } catch (error) {
        console.error('Failed to fetch dependencies');
      }
    };
    fetchData();
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">
            Batch Name <span className="text-red-500">*</span>
          </Label>
          <Input id="name" placeholder="Mathematics Batch A" {...register('name')} />
          {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">
            Subject <span className="text-red-500">*</span>
          </Label>
          <Input id="subject" placeholder="Mathematics" {...register('subject')} />
          {errors.subject && <p className="text-xs text-red-500">{errors.subject.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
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

        <div className="space-y-2">
          <Label htmlFor="teacherId">
            Teacher <span className="text-red-500">*</span>
          </Label>
          <select
            id="teacherId"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
            {...register('teacherId')}
          >
            <option value="">Select Teacher</option>
            {teachers.map((teacher) => (
              <option key={teacher._id} value={teacher._id}>
                {teacher.name}
              </option>
            ))}
          </select>
          {errors.teacherId && <p className="text-xs text-red-500">{errors.teacherId.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="capacity">Capacity</Label>
          <Input id="capacity" type="number" {...register('capacity')} />
          {errors.capacity && <p className="text-xs text-red-500">{errors.capacity.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="fees">Fees (Monthly)</Label>
          <Input id="fees" type="number" {...register('fees')} />
          {errors.fees && <p className="text-xs text-red-500">{errors.fees.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start Date</Label>
          <Input id="startDate" type="date" {...register('startDate')} />
          {errors.startDate && <p className="text-xs text-red-500">{errors.startDate.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate">End Date (Optional)</Label>
          <Input id="endDate" type="date" {...register('endDate')} />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Schedule</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ day: 'Monday', startTime: '', endTime: '' })}
          >
            <Plus className="h-4 w-4 mr-1" /> Add Slot
          </Button>
        </div>
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 items-end">
            <div className="flex-1">
              <select
                {...register(`schedule.${index}.day`)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
                  (d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  )
                )}
              </select>
            </div>
            <div className="w-24">
              <Input type="time" {...register(`schedule.${index}.startTime`)} />
            </div>
            <span className="pb-2">-</span>
            <div className="w-24">
              <Input type="time" {...register(`schedule.${index}.endTime`)} />
            </div>
            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        ))}
        {errors.schedule && <p className="text-xs text-red-500">{errors.schedule.message}</p>}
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
              ? 'Update Batch'
              : 'Create Batch'}
        </Button>
      </div>
    </form>
  );
}
