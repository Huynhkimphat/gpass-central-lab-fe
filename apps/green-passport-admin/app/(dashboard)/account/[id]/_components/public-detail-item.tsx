interface PublicDetailItemProps {
  title: string;
  value: string;
}

const EMPTY_TEXT = '--';

export const PublicDetailItem = ({ title, value }: PublicDetailItemProps) => {
  return (
    <div className='flex flex-col gap-0.5'>
      <span className='text-[13px] font-medium text-muted-foreground truncate'>
        {title}
      </span>
      <span className='text-[13px] font-light text-muted-foreground'>
        {value?.trim() || EMPTY_TEXT}
      </span>
    </div>
  );
};
