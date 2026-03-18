import { Dialog } from '@/components/ui/Dialog';
import { CenterForm, CenterFormData } from '../forms/CenterForm';

interface CenterDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CenterFormData) => Promise<void>;
  initialData?: any;
  isLoading: boolean;
  title: string;
}

export function CenterDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
  title,
}: CenterDialogProps) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} title={title}>
      <CenterForm
        initialData={initialData}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={onClose}
        isEdit={!!initialData}
      />
    </Dialog>
  );
}
