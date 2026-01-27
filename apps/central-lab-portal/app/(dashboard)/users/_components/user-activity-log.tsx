import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, CheckCircle, FileText, LogIn, Settings } from 'lucide-react';

import { formatDateTime } from '../_lib/utils';

interface ActivityLogEntry {
  id: string;
  type: 'login' | 'application' | 'setting' | 'verification';
  title: string;
  description: string;
  timestamp: string;
}

interface UserActivityLogProps {
  userId: string;
}

/**
 * User Activity Log Component
 * Shows recent user activities
 * TODO: Connect to real API endpoint
 */
export async function UserActivityLog({ userId }: UserActivityLogProps) {
  // Mock data - replace with actual API call
  const activities: ActivityLogEntry[] = [
    {
      id: '1',
      type: 'login',
      title: 'Logged in',
      description: 'User logged in from Bangkok, Thailand',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    },
    {
      id: '2',
      type: 'application',
      title: 'Submitted application',
      description: 'Application #12345 for pesticide analysis',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: '3',
      type: 'verification',
      title: 'Verified result',
      description: 'Verified test result for application #12340',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: '4',
      type: 'setting',
      title: 'Updated settings',
      description: 'Changed notification preferences',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
  ];

  const getActivityIcon = (type: ActivityLogEntry['type']) => {
    switch (type) {
      case 'login':
        return <LogIn className='h-4 w-4' />;
      case 'application':
        return <FileText className='h-4 w-4' />;
      case 'verification':
        return <CheckCircle className='h-4 w-4' />;
      case 'setting':
        return <Settings className='h-4 w-4' />;
      default:
        return <Activity className='h-4 w-4' />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <Activity className='h-5 w-5' />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className='text-sm text-muted-foreground text-center py-8'>
            No recent activity
          </p>
        ) : (
          <div className='space-y-4'>
            {activities.map((activity, index) => (
              <div key={activity.id} className='flex gap-4'>
                <div className='relative flex flex-col items-center'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full border bg-background'>
                    {getActivityIcon(activity.type)}
                  </div>
                  {index < activities.length - 1 && (
                    <div className='absolute top-8 h-full w-px bg-border' />
                  )}
                </div>
                <div className='flex-1 space-y-1 pb-4'>
                  <p className='text-sm font-medium'>{activity.title}</p>
                  <p className='text-sm text-muted-foreground'>
                    {activity.description}
                  </p>
                  <p className='text-xs text-muted-foreground'>
                    {formatDateTime(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
