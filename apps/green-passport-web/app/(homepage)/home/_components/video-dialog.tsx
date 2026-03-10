'use client';

import { useEffect, useRef } from 'react';

import { sendGTMEvent } from '@next/third-parties/google';
import { AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import {
  MotionDiv,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';

import { GA_EVENT } from '../_libs/constants/ga-event';

interface VideoDialogProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
}

export const VideoDialog = ({ isOpen, onClose, videoUrl }: VideoDialogProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Use ref for stable callback (rerender-dependencies rule)
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Block scroll when dialog is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on escape key - using stable ref
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  // Extract YouTube video ID from URL
  // const getYouTubeEmbedUrl = (url: string) => {
  //   const videoId = url.split("v=")[1]?.split("&")[0];
  //   return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  // };

  useEffect(() => {
    const videoNode = document.querySelector('[data-inspector="teaser-video"]');
    const video = 'teaser';

    let currentPlayId: string | null = null;
    let timePlayed = 0;
    let lastCurrentTime = 0;
    // must sort in ascending order
    // e.g: const thresholds = [0.25, 0.5, 0.75]
    const thresholds = [0.9];
    let lastThresholdIdxPassed = -1;
    const handleSendPlayEvent = () => {
      // only send once in a video session (change video will create new session)
      if (currentPlayId) return;
      currentPlayId = window.crypto.randomUUID();
      sendGTMEvent({
        event: GA_EVENT.VIDEO.VIDEO_START,
        video: video,
        play_id: currentPlayId,
      });
    };
    const handleSendProgressVideo = (e: Event) => {
      if (!currentPlayId) return;
      const target = e.target as HTMLVideoElement;
      const currentTime = target.currentTime;
      const duration = target.duration;
      if (timePlayed >= duration) {
        return;
      }
      const minFrequency = 4; // 4Hz is the min frequency of time update. Browser assumes handlers take no more than 0.25s to execute
      const epsilon = 0.3; // time mismatch tolerance is 0.3s
      const maxPlayingOffset = 1 / minFrequency + epsilon;
      const actualOffset = currentTime - lastCurrentTime;
      const isPlaying = actualOffset > 0 && actualOffset < maxPlayingOffset;

      if (isPlaying) {
        timePlayed += actualOffset;
      }

      const progress = timePlayed / duration;
      lastCurrentTime = currentTime;

      for (const idx in thresholds) {
        const threshold = thresholds[idx];
        if (progress < threshold) {
          break;
        }
        if (+idx > lastThresholdIdxPassed) {
          sendGTMEvent({
            event: GA_EVENT.VIDEO.VIDEO_PROGRESS,
            video: video,
            progress,
            time_played: timePlayed,
            play_id: currentPlayId,
          });
          lastThresholdIdxPassed = +idx;
        }
      }
    };
    const handleSendEndVideo = () => {
      if (!currentPlayId) return;
      sendGTMEvent({
        event: GA_EVENT.VIDEO.VIDEO_COMPLETE,
        video: video,
        play_id: currentPlayId,
      });
    };

    videoNode?.addEventListener('play', handleSendPlayEvent);
    videoNode?.addEventListener('timeupdate', handleSendProgressVideo);
    videoNode?.addEventListener('ended', handleSendEndVideo);
    return () => {
      videoNode?.removeEventListener('play', handleSendPlayEvent);
      videoNode?.removeEventListener('timeupdate', handleSendProgressVideo);
      videoNode?.removeEventListener('ended', handleSendEndVideo);
    };
  }, [isOpen]);

  // Animation configs - disabled if user prefers reduced motion
  const backdropAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.3 },
      };

  const dialogAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.9, y: 20 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.9, y: 20 },
        transition: { duration: 0.3, ease: 'easeOut' as const },
      };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <MotionDiv
            {...backdropAnimation}
            className='fixed inset-0 bg-black/80 z-[9999] backdrop-blur-sm'
            onClick={onClose}
          />

          {/* Dialog Container */}
          <div
            className='fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8 md:p-16'
            onClick={onClose}
          >
            {/* Close Button - Outside the video container */}
            <button
              onClick={onClose}
              className='absolute top-4 right-4 md:top-8 md:right-8 z-[10001] rounded-full p-2 md:p-3 transition-all shadow-lg hover:scale-120'
              aria-label='Close video'
            >
              <X className='w-6 h-6 md:w-8 md:h-8 text-white' strokeWidth={2.5} />
            </button>

            <MotionDiv
              {...dialogAnimation}
              className='relative w-full max-w-5xl rounded-lg overflow-hidden shadow-2xl'
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              {/* Video Container - 16:9 Aspect Ratio */}
              <div className='relative w-full pt-[56.25%]'>
                {/* <iframe
                  className="absolute inset-0 w-full h-full"
                  // src={getYouTubeEmbedUrl(videoUrl)}
                  src={videoUrl}
                  title="Gpass Teaser Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                /> */}

                <video
                  autoPlay
                  muted
                  playsInline
                  controls
                  className='absolute inset-0 w-full h-full'
                  data-inspector='teaser-video'
                >
                  <source src={videoUrl} type='video/mp4' />
                </video>
              </div>
            </MotionDiv>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
