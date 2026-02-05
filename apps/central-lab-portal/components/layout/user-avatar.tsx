import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn, getInitials } from '@/lib/utils';

const fallbackStyles = {
  sm: 'font-medium',
  default: 'text-sm font-semibold',
  lg: 'bg-primary text-primary-foreground text-base font-semibold',
} as const;

interface UserAvatarProps {
  src?: string;
  name?: string;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export function UserAvatar({ src, name, size = 'default', className }: UserAvatarProps) {
  return (
    <Avatar size={size} className={cn(className)}>
      <AvatarImage src={src} alt={name} />
      <AvatarFallback className={fallbackStyles[size]}>
        {getInitials(name || '?')}
      </AvatarFallback>
    </Avatar>
  );
}
