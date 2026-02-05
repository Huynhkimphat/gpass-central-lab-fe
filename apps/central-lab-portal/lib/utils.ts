import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string, max = 2): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, max)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
