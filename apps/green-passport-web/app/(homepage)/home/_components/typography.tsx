import { FC, HTMLAttributes } from 'react';

import { cn } from '@/lib/utils/tw';

type TitleProps = {
  content: string;
  className?: HTMLAttributes<HTMLHeadingElement>['className'];
};

export const Title: FC<TitleProps> = ({ content, className }) => {
  return (
    <h2
      className={cn(
        'text-xl font-semibold text-neutral-600 md:text-xl leading-[140%] whitespace-pre-line',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

type SubTitleProps = {
  content: string;
  className?: HTMLAttributes<HTMLParagraphElement>['className'];
};

export const SubTitle: FC<SubTitleProps> = ({ content, className }) => {
  return (
    <h3
      className={cn(
        'text-4xl font-bold text-blue-600 leading-[135%] whitespace-pre-line',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

type DescProps = {
  content: string;
  className?: HTMLAttributes<HTMLParagraphElement>['className'];
};

export const Description: FC<DescProps> = ({ content, className }) => {
  return (
    <p
      className={cn(
        'text-sm md:text-base text-neutral-600 leading-[150%] whitespace-pre-line',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

type Caption1Props = {
  content: string;
  className?: HTMLAttributes<HTMLParagraphElement>['className'];
};

export const Caption1: FC<Caption1Props> = ({ content, className }) => {
  return (
    <p
      className={cn(
        'text-base text-neutral-900 font-bold md:text-[22px] leading-[135%] whitespace-pre-line',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

type Caption2Props = {
  content: string;
  className?: HTMLAttributes<HTMLParagraphElement>['className'];
};

export const Caption2: FC<Caption2Props> = ({ content, className }) => {
  return (
    <p
      className={cn(
        'text-sm text-neutral-500 md:text-base leading-[150%] whitespace-pre-line',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

type SectionTitleProps = {
  content: string;
  className?: HTMLAttributes<HTMLParagraphElement>['className'];
};

export const SectionTitle: FC<SectionTitleProps> = ({ content, className }) => {
  return (
    <p
      className={cn(
        'text-[32px] font-semibold text-neutral-900 md:text-5xl leading-[130%] whitespace-pre-line',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};
