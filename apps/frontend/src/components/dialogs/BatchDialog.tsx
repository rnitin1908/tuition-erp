import { Dialog } from '@/components/ui/Dialog';
import { BatchForm, BatchFormData } from '../forms/BatchForm';

interface BatchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BatchFormData) => Promise<void>;
  initialData?: any;
  isLoading: boolean;
  title: string;
}

export function BatchDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
  title,
}: BatchDialogProps) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} title={title}>
      <BatchForm
        initialData={initialData}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={onClose}
        isEdit={!!initialData}
      />
    </Dialog>
  );
}
