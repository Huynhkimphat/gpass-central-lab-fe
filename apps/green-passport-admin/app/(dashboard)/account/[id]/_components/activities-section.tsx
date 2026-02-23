'use client';

import { Section } from './section';
import { ActivitiesEmpty } from './activities-empty';
import { ActivityGroupedByMonth, ActivityGroupedByMonthProps } from './activity-grouped-by-month';

interface ActivitiesSectionProps {
  activities: Array<ActivityGroupedByMonthProps>;
}

export const ActivitiesSection = ({ activities }: ActivitiesSectionProps) => {
  return (
    <Section
      title='Activity Overview'
      className='max-h-[690px]'
      contentClassName='p-0 overflow-y-auto'
    >
      {activities.length > 0 ? (
        <div className='flex flex-col gap-6 p-8 pr-7 scrollbar-thin scrollbar-thumb-muted-foreground/20 hover:scrollbar-thumb-muted-foreground/40'>
          {activities.map((activityByMonth) => (
            <ActivityGroupedByMonth
              key={activityByMonth.time}
              {...activityByMonth}
            />
          ))}
        </div>
      ) : (
        <ActivitiesEmpty />
      )}
    </Section>
  );
};
