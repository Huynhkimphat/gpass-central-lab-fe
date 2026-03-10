'use client';

import { withJumpInAnimation } from '../../_libs/animations/withJumpInAnimation';
import { Description, SectionTitle, SubTitle, Title } from '../typography';

export const AnimatedHeroTitle = withJumpInAnimation(
  ({ content }: { content: string }) => (
    <h1
      className='text-4xl font-semibold leading-11 text-[#1E3A8A] md:text-[58px] md:leading-[120%]'
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
);
export const AnimatedTitle = withJumpInAnimation(Title);
export const AnimatedSubTitle = withJumpInAnimation(SubTitle);
export const AnimatedDescription = withJumpInAnimation(Description, {
  delay: 0.5,
});
export const AnimatedSectionTitle = withJumpInAnimation(SectionTitle);
