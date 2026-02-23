'use client';

import { ChevronLeft, FileText, Globe, ShieldOff, Edit, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PostData, PostStatus } from '../../_lib/type';
import { ROUTES } from '@/lib/routes';

interface PostHeaderProps {
  post: PostData;
  onEdit: () => void;
  onDelete: () => void;
}

export function PostHeader({ post, onEdit, onDelete }: PostHeaderProps) {
  const router = useRouter();

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Button
          variant='ghost'
          size='icon'
          className='rounded-xl'
          onClick={() => router.push(ROUTES.POST.LIST as any)}
        >
          <ChevronLeft className='size-5' />
        </Button>
        <div className='w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center'>
          <FileText className='w-6 h-6 text-primary' />
        </div>
        <div>
          <h1 className='text-2xl font-bold'>Post Details</h1>
          <p className='text-muted-foreground text-sm flex items-center gap-2'>
            ID: <span className='font-mono'>{post.id}</span>
            <span>•</span>
            <span className='flex items-center gap-1 capitalize'>
              {post.status === PostStatus.ACTIVE ? (
                <Globe className='w-3 h-3' />
              ) : (
                <ShieldOff className='w-3 h-3' />
              )}
              {post.status}
            </span>
          </p>
        </div>
      </div>
      <div className='flex items-center gap-3'>
        <Button variant='outline' className='rounded-xl gap-2' onClick={onEdit}>
          <Edit className='w-4 h-4' /> Edit Post
        </Button>
        <Button variant='destructive' className='rounded-xl gap-2' onClick={onDelete}>
          <Trash2 className='w-4 h-4' /> Delete
        </Button>
      </div>
    </div>
  );
}
