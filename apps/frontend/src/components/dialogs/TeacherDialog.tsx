import { Dialog } from '@/components/ui/Dialog';
import { TeacherForm, TeacherFormData } from '../forms/TeacherForm';

interface TeacherDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TeacherFormData) => Promise<void>;
  initialData?: any;
  isLoading: boolean;
  title: string;
}

export function TeacherDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
  title,
}: TeacherDialogProps) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} title={title}>
      <TeacherForm
        initialData={initialData}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={onClose}
        isEdit={!!initialData}
      />
    </Dialog>
  );
}
