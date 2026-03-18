import { Dialog } from '@/components/ui/Dialog';
import { StudentForm, StudentFormData } from '../forms/StudentForm';

interface StudentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: StudentFormData) => Promise<void>;
  initialData?: StudentFormData;
  isLoading: boolean;
  title: string;
}

export function StudentDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
  title,
}: StudentDialogProps) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} title={title}>
      <StudentForm
        initialData={initialData}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={onClose}
        isEdit={!!initialData}
      />
    </Dialog>
  );
}
