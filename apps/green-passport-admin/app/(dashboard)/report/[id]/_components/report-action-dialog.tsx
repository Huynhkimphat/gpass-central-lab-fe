'use client';

import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';

interface ReportActionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText: string;
  confirmVariant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
}

export function ReportActionDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  confirmVariant = 'default',
}: ReportActionDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 gap-0 overflow-hidden rounded-[24px]">
        <DialogHeader className="p-6 pb-2 relative">
          <DialogTitle className="text-xl font-bold text-center w-full">
            {title}
          </DialogTitle>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full h-8 w-8 p-0"
              />
            }
          >
            <X className="h-5 w-5" />
          </DialogClose>
        </DialogHeader>

        <div className="px-6 py-4 text-center">
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {description}
          </p>
        </div>

        <DialogFooter className="p-6 pt-2 flex flex-row gap-3 sm:justify-center">
          <Button
            variant="outline"
            className="flex-1 rounded-xl h-11 font-semibold"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant={confirmVariant}
            className={`flex-1 rounded-xl h-11 font-semibold ${confirmVariant === 'default' ? 'bg-green-600 hover:bg-green-700' : ''}`}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
