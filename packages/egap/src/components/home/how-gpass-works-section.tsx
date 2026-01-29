'use client';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState } from 'react';

import { sendGTMEvent } from '@next/third-parties/google';
import clsx from 'clsx';
import { ChevronDownIcon } from 'lucide-react';

import { GA_EVENT } from '../../lib/constants/ga-event';
import { interpolate } from '../../lib/i18n';
import { formatDate } from '../../lib/utils/date';
import { useI18n } from '../../providers/locale-context';
import PdfIcon from '../icons/PdfIcon';
import PlayIcon from '../icons/PlayIcon';
import { SectionMarker } from '../section-marker';
import { Description, Title } from '../typography';

const tutorialList = [
  {
    id: 'manual_1',
    slug: 'soil_management',
    title: 'manual_1',
    description: 'manual_1_description',
    videos: {
      en: {
        duration: '01:21',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/soil_management_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Soil_Management.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Soil_Management.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
      th: {
        duration: '01:21',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/soil_management_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Soil_Management.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Soil_Management.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
    },
  },
  {
    id: 'manual_2',
    slug: 'origin_of_variety',
    title: 'manual_2',
    description: 'manual_2_description',
    videos: {
      en: {
        duration: '01:20',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/origin_of_variety_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Origin_of_Variety.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Origin_of_Variety.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
      th: {
        duration: '01:20',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/origin_of_variety_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Origin_of_Variety.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Origin_of_Variety.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
    },
  },
  {
    id: 'manual_3',
    slug: 'pest_infestation',
    title: 'manual_3',
    description: 'manual_3_description',
    videos: {
      en: {
        duration: '01:28',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/pest_infestation_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Pest_Infestation.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Pest_Infestation.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
      th: {
        duration: '01:28',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/pest_infestation_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Pest_Infestation.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Pest_Infestation.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
    },
  },
  {
    id: 'manual_4',
    slug: 'fertilizer_application',
    title: 'manual_4',
    description: 'manual_4_description',
    videos: {
      en: {
        duration: '01:34',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/fertilizer_application_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Fertilizer_Application.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Fertilizer_Application.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
      th: {
        duration: '01:34',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/fertilizer_application_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Fertilizer_Application.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Fertilizer_Application.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
    },
  },
  {
    id: 'manual_5',
    slug: 'chemical_usage',
    title: 'manual_5',
    description: 'manual_5_description',
    videos: {
      en: {
        duration: '01:34',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/chemical_usage_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Chemical_Usage.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Chemical_Usage.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
      th: {
        duration: '01:34',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/chemical_usage_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Chemical_Usage.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Chemical_Usage.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
    },
  },
  {
    id: 'manual_6',
    slug: 'harvesting',
    title: 'manual_6',
    description: 'manual_6_description',
    videos: {
      en: {
        duration: '01:28',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/harvesting_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Harvesting.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Harvesting.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
      th: {
        duration: '01:28',
        updatedAt: new Date('2025-11-10'),
        thumbnail: '/home/how-gpass-works/harvesting_thumbnail.webp',
        links: [
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Harvesting.webm#t=0.001',
            format: 'video/webm',
          },
          {
            // thumb: "" // in case of thumbnail required
            link: 'https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_Harvesting.mp4#t=0.001s',
            format: 'video/mp4',
          },
        ],
      },
    },
  },
];
const tutorialMap = tutorialList.reduce(
  (acc, tutorial) => {
    acc[tutorial.slug] = tutorial;
    return acc;
  },
  {} as Record<string, (typeof tutorialList)[0]>
);

const getTutorialSlug = () => {
  if (typeof window === 'undefined') {
    return tutorialList[0]?.slug ?? '';
  }
  const searchParams = new URLSearchParams(window.location.search);
  const video = searchParams.get('video');
  return tutorialMap[video ?? '']?.slug ?? tutorialList[0]?.slug ?? '';
};

const HowGpassWorksSection = () => {
  const { messages, locale } = useI18n();
  const router = useRouter();
  const [tutorialListOpen, setTutorialListOpen] = useState(true);
  const [selectedTutorialSlug, setSelectedTutorialSlug] = useState(
    tutorialList[0]?.slug ?? ''
  );
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dict = messages.homePage.howGpassWorks;

  const selectedTutorial = tutorialMap[selectedTutorialSlug];
  const videos = selectedTutorial?.videos[locale];
  const updatedAt = videos?.updatedAt;
  const thumbnail = videos?.thumbnail;

  useEffect(() => {
    const init = () => {
      const slug = getTutorialSlug();
      setSelectedTutorialSlug(slug);
      const hash = window.location.hash;
      if (hash === '#how-gpass-works') {
        const element = document.getElementById('how-gpass-works');
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({
              behavior: 'smooth',
            });
          }, 100);
        }
      }
    };

    init();
  }, []);

  useEffect(() => {
    const videoNode = videoRef.current;
    let retryCount = 5;
    const handleReloadVideo = () => {
      if (videoNode) {
        if (retryCount >= 0) {
          videoNode.load();
        }
        retryCount--;
      }
    };

    const handlePauseVideo = () => {
      if (videoNode) {
        videoNode.pause();
      }
    };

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
        video: selectedTutorialSlug,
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
        if (!threshold || progress < threshold) {
          break;
        }
        if (+idx > lastThresholdIdxPassed) {
          sendGTMEvent({
            event: GA_EVENT.VIDEO.VIDEO_PROGRESS,
            video: selectedTutorialSlug,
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
        video: selectedTutorialSlug,
        play_id: currentPlayId,
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            handlePauseVideo();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    videoNode?.addEventListener('error', handleReloadVideo);
    videoNode?.addEventListener('play', handleSendPlayEvent);
    videoNode?.addEventListener('timeupdate', handleSendProgressVideo);
    videoNode?.addEventListener('ended', handleSendEndVideo);
    return () => {
      videoNode?.removeEventListener('error', handleReloadVideo);
      videoNode?.removeEventListener('play', handleSendPlayEvent);
      videoNode?.removeEventListener('timeupdate', handleSendProgressVideo);
      videoNode?.removeEventListener('ended', handleSendEndVideo);
    };
  }, [selectedTutorialSlug]);

  // useEffect(() => {
  //   const handleOutOfView = () => {
  //     const url = new URL(window.location.href);
  //     const hash = url.hash;
  //     if (hash === '#how-gpass-works') {
  //       return;
  //     }
  //     url.searchParams.delete("video");
  //     router.replace(url.toString(), { scroll: false });
  //   };
  //   const handleInView = () => {
  //     const url = new URL(window.location.href);
  //     url.hash = "how-gpass-works";
  //     url.searchParams.set("video", selectedTutorialSlug);
  //     router.replace(url.toString(), { scroll: false });
  //   };
  //   const observer = new IntersectionObserver((entries) => {
  //     entries.forEach((entry) => {
  //       if (entry.isIntersecting) {
  //         handleInView();
  //       } else {
  //         handleOutOfView();
  //       }
  //     });
  //   }, { threshold: 0.5 });

  //   if (sectionRef.current) {
  //     observer.observe(sectionRef.current);
  //   }
  //   return () => {
  //     observer.disconnect();
  //   };
  // }, [router, selectedTutorialSlug]);

  return (
    <section
      className={clsx(
        'container pt-6 pb-16 md:py-24',
        'px-var(--section-px-mobile) md:px-var(--section-px-pc)',
        'py-8 md:py-0'
      )}
      id='how-gpass-works'
      data-internal-view='how-gpass-works'
      ref={sectionRef}
    >
      <div className='flex flex-col gap-4 items-center'>
        <SectionMarker name={dict.marker} />
        <Title
          className='text-center text-black !text-[2rem] md:!text-5xl !leading-[1.3]'
          content={dict.title}
        />
        <Description
          className='text-center max-w-3xl !text-sm md:!text-lg !leading-normal'
          content={dict.description}
        />
      </div>
      <div className='h-4 md:h-10'></div>
      <div className='sr-only'>
        {tutorialList.map((tutorial) => {
          const thumbnail = tutorial.videos[locale].thumbnail;
          const title = dict[tutorial.title as keyof typeof dict];
          return (
            <Fragment key={tutorial.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={tutorial.id}
                src={thumbnail}
                alt={title}
                srcSet={`${thumbnail} 1x, ${thumbnail} 2x`}
              />
            </Fragment>
          );
        })}
      </div>
      <div className='flex flex-col md:flex-row gap-4 items-center md:items-start'>
        <div className='flex-2 flex flex-col'>
          <video
            controls
            muted
            playsInline
            className='w-full h-auto aspect-video object-cover rounded-xl'
            poster={thumbnail}
            preload='auto'
            ref={videoRef}
            key={selectedTutorialSlug}
            data-video={selectedTutorialSlug}
          >
            {videos?.links.map((link) => (
              <source key={link.link} src={link.link} type={link.format} />
            ))}
          </video>
          <div className='h-4 md:h-5'></div>
          <div className='flex flex-col gap-1'>
            <h3 className='font-semibold text-gray-900 font-poppins text-sm md:text-base leading-[1.4]'>
              {selectedTutorial && dict[selectedTutorial.title as keyof typeof dict]}
            </h3>
            <span className='text-neutral-400 text-xs md:text-sm leading-normal'>
              {updatedAt &&
                interpolate(dict.updatedAt, {
                  date: formatDate(updatedAt, locale == 'th' ? 'th-TH' : 'en-US'),
                })}
            </span>
          </div>
          <div className='h-2 md:h-4'></div>
          <p className='text-neutral-500 py-3 px-4 rounded-2xl bg-neutral-100 text-sm md:text-base leading-[1.4]'>
            {selectedTutorial && dict[selectedTutorial.description as keyof typeof dict]}
          </p>
        </div>

        <div className='flex-1 border border-border rounded-xl'>
          <div className='flex items-center p-4 justify-between'>
            <div className='flex items-center gap-2 text-neutral-700'>
              <PlayIcon size={24} />
              <span className='font-medium leading-[1.4] text-sm'>
                {dict.videoTutorial}
              </span>
            </div>
            <ChevronDownIcon
              className={clsx(
                'flex-shrink-0 transition-transform duration-300 ease-in-out cursor-pointer',
                tutorialListOpen ? 'rotate-180' : ''
              )}
              size={24}
              onClick={() => setTutorialListOpen((prev) => !prev)}
            />
          </div>
          {/* Tutorial List */}
          <div
            className={clsx(
              'divide-y px-3 divide-slate-200 transition-all duration-300 ease-in-out',
              tutorialListOpen
                ? 'h-[19.5rem] opacity-100 scrollbar-hide'
                : 'h-0 opacity-0 pointer-events-none'
            )}
          >
            {tutorialList.map((tutorial, _) => {
              const isSelected = selectedTutorialSlug === tutorial.slug;
              const duration = tutorial.videos[locale].duration;
              return (
                <button
                  key={tutorial.id}
                  onClick={() => {
                    setSelectedTutorialSlug(tutorial.slug);
                    const url = new URL(window.location.href);
                    url.hash = 'how-gpass-works';
                    url.searchParams.set('video', tutorial.slug);
                    router.replace(url.toString() as any, { scroll: false });
                    sendGTMEvent({
                      event: GA_EVENT.HOW_GPASS_WORKS.VIDEO_SELECT,
                      video: tutorial.slug,
                    });
                  }}
                  className={clsx(
                    'w-full py-3 text-left rounded-2xl border-0',
                    isSelected ? 'bg-blue-50' : 'hover:bg-slate-50'
                  )}
                >
                  <div
                    className={clsx(
                      'flex px-4 py-1 items-center justify-between border-blue-500 font-medium',
                      isSelected ? 'text-primary border-l-3' : 'text-neutral-500'
                    )}
                  >
                    <p className='text-sm font-medium'>
                      {dict[tutorial.title as keyof typeof dict]}
                    </p>
                    <span className='text-sm'>
                      {interpolate(dict.t_min, { time: duration })}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className='h-2 md:h-6'></div>
          <div className='p-4 md:pt-5 border-t border-border'>
            <div className='text-sm leading-[1.4] font-medium text-neutral-600'>
              {dict.userGuide}
            </div>
            <div className='h-3'></div>
            <div className='flex justify-between gap-2 py-3'>
              <div className='flex items-center gap-2 font-medium'>
                <PdfIcon size={24} />
                <span className='text-sm leading-[1.4] font-medium text-neutral-500'>
                  {dict.userManualFile}
                </span>
              </div>
              <a
                href='https://directus-egap-asset.e-trace.bks.com/gpass-landing-page/GPass_Farmer_User_Manual.pdf'
                target='_blank'
                rel='noopener noreferrer'
                className='text-primary hover:text-blue-400 font-medium'
                id='user-guide-link'
              >
                {dict.view}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowGpassWorksSection;
