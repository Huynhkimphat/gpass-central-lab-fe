'use client';

import { CheckCircle, Clock, Download, Eye } from 'lucide-react';

import PageHeaderText from '@/components/layout/page-header-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const testCategories = [
  {
    category: 'Water Quality Tests',
    tests: [
      {
        id: 1,
        name: 'pH Level Analysis',
        status: 'Active',
        completed: 145,
        pending: 12,
      },
      {
        id: 2,
        name: 'Turbidity Testing',
        status: 'Active',
        completed: 98,
        pending: 5,
      },
      {
        id: 3,
        name: 'Dissolved Oxygen',
        status: 'Active',
        completed: 76,
        pending: 8,
      },
    ],
  },
  {
    category: 'Soil Analysis',
    tests: [
      {
        id: 4,
        name: 'Nutrient Content',
        status: 'Active',
        completed: 234,
        pending: 15,
      },
      {
        id: 5,
        name: 'Heavy Metal Detection',
        status: 'Active',
        completed: 89,
        pending: 3,
      },
      {
        id: 6,
        name: 'Bacterial Analysis',
        status: 'Active',
        completed: 156,
        pending: 9,
      },
    ],
  },
];

export default function TestsPage() {
  return (
    <div className='flex flex-col h-full gap-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <PageHeaderText
          title='Test Management'
          description='Manage available test types and track their status'
        />
      </div>

      {/* Main Content */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-4 flex-1 min-h-0'>
          <Tabs defaultValue='water' className='flex flex-col gap-4 flex-1'>
            <TabsList>
              <TabsTrigger value='water'>Water Quality</TabsTrigger>
              <TabsTrigger value='soil'>Soil Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value='water' className='space-y-4 mt-0'>
              {testCategories[0].tests.map((test) => (
                <Card key={test.id}>
                  <CardHeader className='pb-3'>
                    <div className='flex items-center justify-between'>
                      <div>
                        <CardTitle>{test.name}</CardTitle>
                        <CardDescription>
                          Routine testing for water samples
                        </CardDescription>
                      </div>
                      <Badge variant='success'>{test.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>
                          Completed This Month
                        </p>
                        <div className='flex items-baseline gap-2'>
                          <p className='text-2xl font-bold'>{test.completed}</p>
                          <CheckCircle className='w-4 h-4 text-green-600' />
                        </div>
                      </div>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>Pending</p>
                        <div className='flex items-baseline gap-2'>
                          <p className='text-2xl font-bold'>{test.pending}</p>
                          <Clock className='w-4 h-4 text-yellow-600' />
                        </div>
                      </div>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>Pass Rate</p>
                        <p className='text-2xl font-bold'>98%</p>
                      </div>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>Avg. Time</p>
                        <p className='text-2xl font-bold'>4.2h</p>
                      </div>
                    </div>

                    <div className='flex gap-2'>
                      <Button variant='outline'>
                        <Eye className='w-4 h-4 mr-2' />
                        View Results
                      </Button>
                      <Button variant='outline'>
                        <Download className='w-4 h-4 mr-2' />
                        Export Data
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value='soil' className='space-y-4 mt-0'>
              {testCategories[1].tests.map((test) => (
                <Card key={test.id}>
                  <CardHeader className='pb-3'>
                    <div className='flex items-center justify-between'>
                      <div>
                        <CardTitle>{test.name}</CardTitle>
                        <CardDescription>
                          Comprehensive soil analysis services
                        </CardDescription>
                      </div>
                      <Badge variant='success'>{test.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>
                          Completed This Month
                        </p>
                        <div className='flex items-baseline gap-2'>
                          <p className='text-2xl font-bold'>{test.completed}</p>
                          <CheckCircle className='w-4 h-4 text-green-600' />
                        </div>
                      </div>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>Pending</p>
                        <div className='flex items-baseline gap-2'>
                          <p className='text-2xl font-bold'>{test.pending}</p>
                          <Clock className='w-4 h-4 text-yellow-600' />
                        </div>
                      </div>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>Pass Rate</p>
                        <p className='text-2xl font-bold'>97%</p>
                      </div>
                      <div>
                        <p className='text-xs text-muted-foreground mb-1'>Avg. Time</p>
                        <p className='text-2xl font-bold'>6.5h</p>
                      </div>
                    </div>

                    <div className='flex gap-2'>
                      <Button variant='outline'>
                        <Eye className='w-4 h-4 mr-2' />
                        View Results
                      </Button>
                      <Button variant='outline'>
                        <Download className='w-4 h-4 mr-2' />
                        Export Data
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
