'use client';

import { useState, useMemo } from 'react';
import {
  Users,
  Shield,
  Settings,
  Calendar,
  Clock,
  UserMinus,
  Plus,
  Loader2
} from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { GroupPrivacy, GroupAccount, GroupStatus } from '../../_lib/type';
import { GroupFormDialog } from '../../_components/group-form-dialog';
import { useGroupStore } from '../../_lib/store';
import { toast } from 'sonner';
import { useParams, useRouter } from 'next/navigation';
import { UserSelectionDialog } from '@/components/user-selection-dialog';
import { GroupHeader } from './group-header';
import { ROUTES } from '@/lib/routes';

export function GroupDetailClient() {
  const { id } = useParams() as { id: string };
  const { getGroupById, updateGroup, deleteGroup, users, isLoading } = useGroupStore();
  const group = getGroupById(id);
  const router = useRouter();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAdminPickerOpen, setIsAdminPickerOpen] = useState(false);
  const [isMemberPickerOpen, setIsMemberPickerOpen] = useState(false);

  const groupMembers = useMemo(() => {
    if (!group) return [];
    return users.filter(u => group.memberIds.includes(u.id));
  }, [users, group?.memberIds]);

  if (isLoading) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] gap-4'>
        <Loader2 className='w-8 h-8 text-primary animate-spin' />
        <p className='text-muted-foreground animate-pulse'>Loading group details...</p>
      </div>
    );
  }

  if (!group) {
    return (
      <div className='p-8 text-center space-y-4'>
        <Users className='w-12 h-12 text-muted-foreground mx-auto opacity-20' />
        <p className='text-muted-foreground'>Group not found or has been removed.</p>
        <Button variant='outline' onClick={() => router.push(ROUTES.GROUP.LIST as any)}>
          Back to list
        </Button>
      </div>
    );
  }

  const handleRemoveMember = (userId: string) => {
    const newMemberIds = group.memberIds.filter(id => id !== userId);
    updateGroup(group.id, {
      memberIds: newMemberIds,
      memberCount: newMemberIds.length
    });
    toast.success('Member removed');
  };

  const handleAddMember = (user: GroupAccount) => {
    if (group.memberIds.includes(user.id)) {
      toast.error('User is already a member');
      return;
    }
    const newMemberIds = [...group.memberIds, user.id];
    updateGroup(group.id, {
      memberIds: newMemberIds,
      memberCount: newMemberIds.length
    });
    toast.success(`${user.fullName} added to the group`);
  };

  const handleDeleteGroup = () => {
    deleteGroup(group.id);
    toast.success('Group deleted');
    router.push(ROUTES.GROUP.LIST as any);
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'PPP p');
    } catch (e) {
      return dateString;
    }
  };

  const isDeleted = group.status === GroupStatus.DELETED;

  return (
    <div className='space-y-6  max-w-[1440px] w-full mx-auto'>
      <GroupHeader
        group={group}
        onEdit={() => setIsEditOpen(true)}
        onDelete={handleDeleteGroup}
        isDeleted={isDeleted}
      />

      <div className='grid grid-cols-12 gap-6'>
        {/* Left Column */}
        <div className='col-span-12 lg:col-span-8 space-y-6'>
          <Card className='shadow-sm border-border rounded-[20px]'>
            <CardHeader className='bg-muted/5 border-b py-4'>
              <CardTitle className='text-base font-semibold flex items-center gap-2'>
                <Settings className='w-4 h-4 text-primary' />
                General Information
              </CardTitle>
            </CardHeader>
            <CardContent className='pt-6 space-y-6'>
              <div className='grid grid-cols-2 gap-6'>
                <div className='space-y-1'>
                  <span className='text-[13px] font-medium text-muted-foreground'>Group Name</span>
                  <p className='text-sm font-semibold'>{group.name}</p>
                </div>
                <div className='space-y-1'>
                  <span className='text-[13px] font-medium text-muted-foreground'>Privacy</span>
                  <div className='pt-1'>
                    <Badge variant={group.privacy === GroupPrivacy.PUBLIC ? 'secondary' : 'outline'}>
                      {group.privacy}
                    </Badge>
                  </div>
                </div>
                <div className='col-span-2 space-y-1'>
                  <span className='text-[13px] font-medium text-muted-foreground'>Description</span>
                  <p className='text-sm text-foreground leading-relaxed'>
                    {group.description || 'No description provided for this group.'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className='shadow-sm border-border rounded-[20px]'>
            <CardHeader className='bg-muted/5 border-b py-4 flex flex-row items-center justify-between'>
              <CardTitle className='text-base font-semibold flex items-center gap-2'>
                <Users className='w-4 h-4 text-primary' />
                Group Members ({groupMembers.length})
              </CardTitle>
              <Button
                variant='outline'
                size='sm'
                className='rounded-lg gap-1'
                onClick={() => setIsMemberPickerOpen(true)}
              >
                <Plus className='w-3 h-3' /> Add
              </Button>
            </CardHeader>
            <CardContent className='pt-6'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {groupMembers.map(member => (
                  <div key={member.id} className='flex items-center justify-between p-3 rounded-xl border border-border group/member'>
                    <div className='flex items-center gap-3'>
                      <Avatar className='size-8'>
                        <AvatarImage src={member.avatarUrl} />
                        <AvatarFallback>{member.fullName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className='flex flex-col min-w-0'>
                        <span className='text-sm font-medium truncate'>{member.fullName}</span>
                        <span className='text-xs text-muted-foreground truncate'>{member.phoneNumber}</span>
                      </div>
                    </div>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='text-destructive opacity-0 group-hover/member:opacity-100 transition-opacity'
                      onClick={() => handleRemoveMember(member.id)}
                    >
                      <UserMinus className='w-4 h-4' />
                    </Button>
                  </div>
                ))}
                {groupMembers.length === 0 && (
                  <div className='col-span-2 py-8 text-center text-muted-foreground text-sm'>
                    No members in this group.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className='col-span-12 lg:col-span-4 space-y-6'>
          <Card className='shadow-sm border-border rounded-[20px]'>
            <CardHeader className='bg-muted/5 border-b py-4'>
              <CardTitle className='text-base font-semibold flex items-center gap-2'>
                <Shield className='w-4 h-4 text-primary' />
                Administrators
              </CardTitle>
            </CardHeader>
            <CardContent className='pt-6 space-y-4'>
              <div className='flex items-center justify-between p-3 rounded-xl border border-border bg-muted/5'>
                <div className='flex items-center gap-3'>
                  <Avatar className='border border-border'>
                    <AvatarImage src={group.admin.avatarUrl} />
                    <AvatarFallback>{group.admin.fullName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className='flex flex-col'>
                    <span className='text-sm font-semibold'>{group.admin.fullName}</span>
                    <span className='text-xs text-muted-foreground'>{group.admin.phoneNumber}</span>
                  </div>
                </div>
                <Badge variant='outline' className='bg-primary/5 text-primary border-primary/20'>Admin</Badge>
              </div>
              <Button
                variant='ghost'
                className='w-full rounded-xl text-primary hover:text-primary hover:bg-primary/5'
                onClick={() => setIsAdminPickerOpen(true)}
              >
                Change Admin
              </Button>
            </CardContent>
          </Card>

          <Card className='shadow-sm border-border rounded-[20px]'>
            <CardHeader className='bg-muted/5 border-b py-4'>
              <CardTitle className='text-base font-semibold flex items-center gap-2'>
                <Clock className='w-4 h-4 text-primary' />
                History
              </CardTitle>
            </CardHeader>
            <CardContent className='pt-6 space-y-4'>
              <div className='space-y-1'>
                <span className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
                  <Calendar className='w-3 h-3' /> Created At
                </span>
                <p className='text-sm'>{formatDate(group.createdAt)}</p>
              </div>
              <Separator />
              <div className='space-y-1'>
                <span className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
                  <Clock className='w-3 h-3' /> Last Updated
                </span>
                <p className='text-sm'>{formatDate(group.updatedAt)}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <GroupFormDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        group={group}
        onSuccess={() => toast.success('Group information updated')}
      />

      <UserSelectionDialog
        open={isAdminPickerOpen}
        onOpenChange={setIsAdminPickerOpen}
        title='Change Administrator'
        users={users}
        onSelect={(user) => {
          updateGroup(group.id, { admin: user });
          toast.success(`Admin changed to ${user.fullName}`);
        }}
      />

      <UserSelectionDialog
        open={isMemberPickerOpen}
        onOpenChange={setIsMemberPickerOpen}
        title='Add New Member'
        users={users}
        onSelect={handleAddMember}
      />
    </div>
  );
}
