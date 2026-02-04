'use client';

import Image from 'next/image';
import { useState } from 'react';

import { RotateCw, ZoomIn, ZoomOut } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface ImageViewerProps {
  fileUrl: string;
  fileName: string;
}

export function ImageViewer({ fileUrl, fileName }: ImageViewerProps) {
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleReset = () => {
    setScale(1);
    setRotation(0);
  };

  return (
    <div className='flex h-full flex-col'>
      {/* Controls */}
      <div className='flex items-center justify-center gap-2 border-b p-2'>
        <Button
          variant='outline'
          size='sm'
          onClick={handleZoomOut}
          disabled={scale <= 0.5}
        >
          <ZoomOut className='size-4' />
        </Button>
        <span className='min-w-[60px] text-center text-sm'>
          {Math.round(scale * 100)}%
        </span>
        <Button variant='outline' size='sm' onClick={handleZoomIn} disabled={scale >= 3}>
          <ZoomIn className='size-4' />
        </Button>
        <Button variant='outline' size='sm' onClick={handleRotate}>
          <RotateCw className='size-4' />
        </Button>
        <Button variant='outline' size='sm' onClick={handleReset}>
          Reset
        </Button>
      </div>

      {/* Image Container */}
      <div className='relative flex-1 overflow-auto'>
        <div className='flex min-h-full items-center justify-center p-8'>
          <div
            style={{
              transform: `scale(${scale}) rotate(${rotation}deg)`,
              transition: 'transform 0.2s ease',
            }}
          >
            <Image
              src={fileUrl}
              alt={fileName}
              width={800}
              height={600}
              className='max-w-full rounded-lg bg-auto object-contain shadow-lg'
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
}
