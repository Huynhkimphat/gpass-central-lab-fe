import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import {
  ArrowLeft,
  Building2,
  Calendar,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Shield,
  User,
} from 'lucide-react';

import { getUserDetail } from '@/app/actions/users';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

import { UserActivityLog } from '../_components/user-activity-log';
import { UserDetailActions } from '../_components/user-detail-actions';
import {
  formatDate,
  formatDateTime,
  getUserRoleLabel,
  getUserRoleVariant,
  getUserStatusLabel,
  getUserStatusVariant,
} from '../_lib/utils';

interface UserDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

/**
 * User Detail Page
 * Shows comprehensive information about a specific user
 */
export default async function UserDetailPage({ params }: UserDetailPageProps) {
  const { id } = await params;

  let userData;
  try {
    const response = await getUserDetail(id);
    userData = response.data;
  } catch (error) {
    notFound();
  }

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const displayName = userData.name || `${userData.firstName} ${userData.lastName}`;

  return (
    <div className='space-y-6'>
      {/* Breadcrumb Navigation */}
      {/* <div className='flex items-center gap-2 text-sm text-muted-foreground'>
        <Link href='/users' className='hover:text-foreground'>
          User Management
        </Link>
        <ChevronRight className='h-4 w-4' />
        <span className='text-foreground'>{displayName}</span>
      </div> */}

      {/* Header */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          {/* <Link href='/users'>
            <Button variant='outline' size='icon'>
              <ArrowLeft className='h-4 w-4' />
            </Button>
          </Link> */}
          <div>
            <h1 className='text-3xl font-bold tracking-tight'>
              {`Hello, ${displayName}`}
            </h1>
            <p className='text-muted-foreground'>{userData.email}</p>
          </div>
        </div>
        <UserDetailActions userId={id} currentStatus={userData.status || 'active'} />
      </div>

      {/* Main Content */}
      <div className='grid gap-6 lg:grid-cols-3'>
        {/* Left Column - Primary Info */}
        <div className='lg:col-span-2 space-y-6'>
          {/* Profile Card */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent className='space-y-6'>
              {/* Avatar and Basic Info */}
              <div className='flex items-start gap-4'>
                <Avatar className='h-20 w-20'>
                  <AvatarImage src={userData.avatar} alt={displayName} />
                  <AvatarFallback className='text-2xl'>
                    {getInitials(displayName)}
                  </AvatarFallback>
                </Avatar>
                <div className='flex-1 space-y-2'>
                  <div className='flex items-center gap-2'>
                    <h3 className='text-xl font-semibold'>{displayName}</h3>
                    <Badge variant={getUserStatusVariant(userData.status || 'active')}>
                      {getUserStatusLabel(userData.status || 'active')}
                    </Badge>
                  </div>
                  {userData.position && (
                    <p className='text-muted-foreground'>{userData.position}</p>
                  )}
                  <Badge variant={getUserRoleVariant(userData.role)}>
                    {getUserRoleLabel(userData.role)}
                  </Badge>
                </div>
              </div>

              <Separator />

              {/* Contact Information */}
              <div className='grid gap-4 md:grid-cols-2'>
                <div className='space-y-4'>
                  <div className='flex items-center gap-3'>
                    <Mail className='h-4 w-4 text-muted-foreground' />
                    <div>
                      <p className='text-sm font-medium'>Email</p>
                      <p className='text-sm text-muted-foreground'>{userData.email}</p>
                    </div>
                  </div>

                  {userData.phoneNumber && (
                    <div className='flex items-center gap-3'>
                      <Phone className='h-4 w-4 text-muted-foreground' />
                      <div>
                        <p className='text-sm font-medium'>Phone</p>
                        <p className='text-sm text-muted-foreground'>
                          {userData.phoneNumber}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className='space-y-4'>
                  {userData.department && (
                    <div className='flex items-center gap-3'>
                      <Building2 className='h-4 w-4 text-muted-foreground' />
                      <div>
                        <p className='text-sm font-medium'>Department</p>
                        <p className='text-sm text-muted-foreground'>
                          {userData.department}
                        </p>
                      </div>
                    </div>
                  )}

                  {userData.labBranch && (
                    <div className='flex items-center gap-3'>
                      <MapPin className='h-4 w-4 text-muted-foreground' />
                      <div>
                        <p className='text-sm font-medium'>Lab Branch</p>
                        <p className='text-sm text-muted-foreground'>
                          {userData.labBranch}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Permissions Card */}
          <Card>
            <CardHeader>
              <CardTitle>Permissions & Access</CardTitle>
              <CardDescription>Role-based access control settings</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='flex items-center gap-3'>
                <Shield className='h-4 w-4 text-muted-foreground' />
                <div className='flex-1'>
                  <p className='text-sm font-medium'>Role</p>
                  <p className='text-sm text-muted-foreground'>
                    {getUserRoleLabel(userData.role)}
                  </p>
                </div>
              </div>

              {userData.permissions && userData.permissions.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <p className='text-sm font-medium mb-3'>Granted Permissions</p>
                    <div className='flex flex-wrap gap-2'>
                      {userData.permissions.map((permission) => (
                        <Badge key={permission} variant='outline'>
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Activity Log */}
          <Suspense fallback={<ActivityLogSkeleton />}>
            <UserActivityLog userId={id} />
          </Suspense>
        </div>

        {/* Right Column - Meta Info */}
        <div className='space-y-6'>
          {/* Account Status Card */}
          <Card>
            <CardHeader>
              <CardTitle>Account Status</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='flex items-center gap-3'>
                <User className='h-4 w-4 text-muted-foreground' />
                <div className='flex-1'>
                  <p className='text-sm font-medium'>User ID</p>
                  <p className='text-sm text-muted-foreground font-mono'>{userData.id}</p>
                </div>
              </div>

              {userData.createdAt && (
                <div className='flex items-center gap-3'>
                  <Calendar className='h-4 w-4 text-muted-foreground' />
                  <div className='flex-1'>
                    <p className='text-sm font-medium'>Member Since</p>
                    <p className='text-sm text-muted-foreground'>
                      {formatDate(userData.createdAt)}
                    </p>
                  </div>
                </div>
              )}

              {userData.lastLogin && (
                <div className='flex items-center gap-3'>
                  <Clock className='h-4 w-4 text-muted-foreground' />
                  <div className='flex-1'>
                    <p className='text-sm font-medium'>Last Login</p>
                    <p className='text-sm text-muted-foreground'>
                      {formatDateTime(userData.lastLogin)}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions Card */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className='space-y-2'>
              <Button variant='outline' className='w-full justify-start'>
                <Mail className='h-4 w-4 mr-2' />
                Send Email
              </Button>
              <Button variant='outline' className='w-full justify-start'>
                <Shield className='h-4 w-4 mr-2' />
                Reset Password
              </Button>
              <Button variant='outline' className='w-full justify-start'>
                <User className='h-4 w-4 mr-2' />
                View Applications
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ActivityLogSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {[...Array(3)].map((_, i) => (
            <div key={i} className='flex gap-3'>
              <div className='h-8 w-8 bg-muted animate-pulse rounded-full' />
              <div className='flex-1 space-y-2'>
                <div className='h-4 w-48 bg-muted animate-pulse rounded' />
                <div className='h-3 w-32 bg-muted animate-pulse rounded' />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
