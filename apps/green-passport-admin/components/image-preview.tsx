'use client';

import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface ImagePreviewProps {
  images: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export function ImagePreview({ images, initialIndex = 0, isOpen, onClose }: ImagePreviewProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, initialIndex]);

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 flex flex-col"
        onClick={onClose}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 relative z-10">
          <div className="flex-1" /> {/* Spacer */}
          <div className="text-white font-medium">
            {currentIndex + 1} / {images.length}
          </div>
          <div className="flex-1 flex justify-end">
            <Button
              variant="ghost"
              size="icon"
              className="text-white rounded-full bg-transparent hover:bg-white/20 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
            >
              <X className="size-6" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center p-4 relative">
          {/* Prev Button */}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute left-4 md:left-8 z-20 text-white hover:bg-white/20 hover:text-white rounded-full h-12 w-12 ${images.length <= 1 ? 'hidden' : ''}`}
            disabled={currentIndex === 0}
            onClick={handlePrev}
          >
            <ChevronLeft className="size-8" />
          </Button>

          {/* Image */}
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            src={images[currentIndex]}
            alt={`Preview ${currentIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain select-none"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Next Button */}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute right-4 md:right-8 z-20 text-white hover:bg-white/20 hover:text-white rounded-full h-12 w-12 ${images.length <= 1 ? 'hidden' : ''}`}
            disabled={currentIndex === images.length - 1}
            onClick={handleNext}
          >
            <ChevronRight className="size-8" />
          </Button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
