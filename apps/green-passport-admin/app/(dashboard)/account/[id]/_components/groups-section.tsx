'use client';

import { Section } from './section';
import { GroupsEmpty } from './groups-empty';
import { GroupItem, GroupItemProps } from './group-item';

interface GroupsSectionProps {
  groups: Array<GroupItemProps>;
}

export const GroupsSection = ({ groups }: GroupsSectionProps) => {
  return (
    <Section title='Groups'>
      {groups.length > 0 ? (
        <div className='flex flex-col gap-4'>
          {groups.map((group) => (
            <GroupItem key={group.name} name={group.name} coverSrc={group.coverSrc} />
          ))}
        </div>
      ) : (
        <GroupsEmpty />
      )}
    </Section>
  );
};
