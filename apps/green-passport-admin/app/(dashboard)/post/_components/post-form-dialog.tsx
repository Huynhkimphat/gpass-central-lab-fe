'use client';

import { useState, useEffect } from 'react';
import { User, Globe, Lock, Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PostData, PostAuthor, PostLocation, PostStatus } from '../_lib/type';
import { usePostStore } from '../_lib/store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useGroupStore } from '../../group/_lib/store';
import { UserSelectionDialog } from '@/components/user-selection-dialog';
import { LocationSelectionDialog } from './location-selection-dialog';

interface PostFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  post?: PostData;
  onSuccess: () => void;
}

export function PostFormDialog({
  open,
  onOpenChange,
  post,
  onSuccess,
}: PostFormDialogProps) {
  const { addPost, updatePost } = usePostStore();
  const { groups, users } = useGroupStore();

  const [content, setContent] = useState('');
  const [author, setAuthor] = useState<PostAuthor | null>(null);
  const [location, setLocation] = useState<PostLocation>({ type: 'personal', name: 'Personal Board' });
  const [status, setStatus] = useState<PostStatus>(PostStatus.ACTIVE);

  const [isUserPickerOpen, setIsUserPickerOpen] = useState(false);
  const [isLocationPickerOpen, setIsLocationPickerOpen] = useState(false);

  useEffect(() => {
    if (post) {
      setContent(post.content);
      setAuthor(post.author);
      setLocation(post.location);
      setStatus(post.status);
    } else {
      setContent('');
      setAuthor(null);
      setLocation({ type: 'personal', name: 'Personal Board' });
      setStatus(PostStatus.ACTIVE);
    }
  }, [post, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content || !author) return;

    const data = {
      content,
      author,
      location,
      status,
    };

    if (post) {
      updatePost(post.id, data);
    } else {
      addPost(data);
    }

    onSuccess();
    onOpenChange(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className='sm:max-w-[520px] rounded-[24px]'>
          <DialogHeader>
            <DialogTitle>{post ? 'Edit Post' : 'Create New Post'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className='space-y-6 pt-4'>
            <div className='space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='content'>Content</Label>
                <Textarea
                  id='content'
                  placeholder='What do you want to say?'
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className='rounded-xl min-h-[120px]'
                  required
                />
              </div>

              <div className='grid grid-cols-2 gap-4'>
                <div className='space-y-2'>
                  <Label>Author</Label>
                  <Button
                    type='button'
                    variant='outline'
                    className='w-full justify-start gap-3 h-12 rounded-xl text-left font-normal border-border'
                    onClick={() => setIsUserPickerOpen(true)}
                  >
                    {author ? (
                      <>
                        <Avatar className='size-6 border border-border'>
                          <AvatarImage src={author.avatarUrl} />
                          <AvatarFallback>{author.fullName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className='truncate text-sm'>{author.fullName}</span>
                      </>
                    ) : (
                      <>
                        <User className='size-4 text-muted-foreground' />
                        <span className='text-muted-foreground text-sm'>Select Author</span>
                      </>
                    )}
                  </Button>
                </div>

                <div className='space-y-2'>
                  <Label>Post To</Label>
                  <Button
                    type='button'
                    variant='outline'
                    className='w-full justify-start gap-3 h-12 rounded-xl text-left font-normal border-border'
                    onClick={() => setIsLocationPickerOpen(true)}
                  >
                    <div className='flex flex-col min-w-0'>
                      <span className='text-sm truncate'>{location.name}</span>
                      <span className='text-[10px] text-muted-foreground capitalize'>{location.type}</span>
                    </div>
                  </Button>
                </div>
              </div>
            </div>

            <DialogFooter className='gap-2 sm:gap-0'>
              <Button
                type='button'
                variant='ghost'
                onClick={() => onOpenChange(false)}
                className='rounded-xl'
              >
                Cancel
              </Button>
              <Button type='submit' className='rounded-xl px-8'>
                {post ? 'Save Changes' : 'Post Now'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* User Selection */}
      <UserSelectionDialog
        open={isUserPickerOpen}
        onOpenChange={setIsUserPickerOpen}
        users={users}
        onSelect={setAuthor}
      />

      {/* Location Selection */}
      <LocationSelectionDialog
        open={isLocationPickerOpen}
        onOpenChange={setIsLocationPickerOpen}
        groups={groups}
        onSelect={setLocation}
      />
    </>
  );
}

// Internal UserSelectionDialog removed


// Internal LocationSelectionDialog removed

