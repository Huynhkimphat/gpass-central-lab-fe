'use client';

import { useEffect, useRef, useState } from 'react';

import { sendGTMEvent } from '@next/third-parties/google';

import {
  MotionDiv,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';

import { GA_EVENT } from '../../_libs/constants/ga-event';
import { AnimatedTitle } from '../animated/typography.animated';

interface MobileVideoSectionProps {
  videoUrl: string;
  title?: string;
}

export const MobileVideoSection = ({
  videoUrl,
  title = 'The Digital GAP System for Thai Farmers',
}: MobileVideoSectionProps) => {
  // const videoRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Animation config - disabled if user prefers reduced motion
  const videoAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
        transition: { duration: 0.6, ease: 'easeOut' as const },
      };

  // Extract YouTube video ID from URL
  // const getYouTubeEmbedUrl = (url: string) => {
  //   const videoId = url.split("v=")[1]?.split("&")[0];
  //   return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&controls=1`;
  // };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the video is visible
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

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
  }, [isVisible]);

  return (
    <section
      ref={containerRef}
      className='w-full md:hidden mb-5 px-(--section-px-mobile) py-12 bg-white'
    >
      {/* Title */}
      {title ? (
        <AnimatedTitle
          content={title}
          className='text-base text-gray-600 mb-2 font-semibold'
        />
      ) : null}

      {/* Video Container */}
      <MotionDiv
        {...videoAnimation}
        className='relative w-full rounded-lg overflow-hidden shadow-xl bg-black'
      >
        {/* 16:9 Aspect Ratio Container */}
        <div className='relative w-full pt-[56.25%]'>
          {isVisible && (
            // <iframe
            //   ref={videoRef}
            //   className="absolute inset-0 w-full h-full"
            //   // src={getYouTubeEmbedUrl(videoUrl)}
            //   src={videoUrl}
            //   title="YouTube video player"
            //   frameBorder="0"
            //   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            //   allowFullScreen
            // />

            <video
              autoPlay
              muted
              playsInline
              controls
              className='absolute inset-0 w-full h-full object-contain z-0'
              data-inspector='teaser-video'
            >
              <source src={videoUrl} type='video/mp4' />
            </video>
          )}
        </div>
      </MotionDiv>
    </section>
  );
};
