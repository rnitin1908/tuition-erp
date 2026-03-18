import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';

const centerSchema = z.object({
  centerName: z.string().min(2, 'Center name is required'),
  contactEmail: z.string().email('Invalid email address').optional().or(z.literal('')),
  contactPhone: z.string().optional(),
  address: z.object({
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    pincode: z.string().min(1, 'Pincode is required'),
    street: z.string().optional(),
    country: z.string().default('India'),
  }),
});

export type CenterFormData = z.infer<typeof centerSchema>;

interface CenterFormProps {
  initialData?: any;
  onSubmit: (data: CenterFormData) => Promise<void>;
  isLoading: boolean;
  onCancel: () => void;
  isEdit?: boolean;
}

export function CenterForm({
  initialData,
  onSubmit,
  isLoading,
  onCancel,
  isEdit,
}: CenterFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CenterFormData>({
    resolver: zodResolver(centerSchema),
    defaultValues: initialData || {
      centerName: '',
      contactEmail: '',
      contactPhone: '',
      address: {
        city: '',
        state: '',
        pincode: '',
        street: '',
        country: 'India',
      },
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="centerName">
          Center Name <span className="text-red-500">*</span>
        </Label>
        <Input id="centerName" placeholder="Main Branch" {...register('centerName')} />
        {errors.centerName && <p className="text-xs text-red-500">{errors.centerName.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="contactEmail">Email</Label>
          <Input
            id="contactEmail"
            type="email"
            placeholder="center@example.com"
            {...register('contactEmail')}
          />
          {errors.contactEmail && (
            <p className="text-xs text-red-500">{errors.contactEmail.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactPhone">Phone</Label>
          <Input id="contactPhone" placeholder="1234567890" {...register('contactPhone')} />
          {errors.contactPhone && (
            <p className="text-xs text-red-500">{errors.contactPhone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="street">Street Address</Label>
        <Input id="street" placeholder="123 Main St" {...register('address.street')} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">
            City <span className="text-red-500">*</span>
          </Label>
          <Input id="city" placeholder="City" {...register('address.city')} />
          {errors.address?.city && (
            <p className="text-xs text-red-500">{errors.address.city.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">
            State <span className="text-red-500">*</span>
          </Label>
          <Input id="state" placeholder="State" {...register('address.state')} />
          {errors.address?.state && (
            <p className="text-xs text-red-500">{errors.address.state.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="pincode">
            Pincode <span className="text-red-500">*</span>
          </Label>
          <Input id="pincode" placeholder="123456" {...register('address.pincode')} />
          {errors.address?.pincode && (
            <p className="text-xs text-red-500">{errors.address.pincode.message}</p>
          )}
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
              ? 'Update Center'
              : 'Add Center'}
        </Button>
      </div>
    </form>
  );
}
