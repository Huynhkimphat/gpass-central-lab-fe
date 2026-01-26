'use client';

import { CheckCircle, Clock, Download, Eye, MessageSquare } from 'lucide-react';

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
    <Card className='flex-1 p-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[#1A202C]'>Test Management</h1>
        <p className='text-[#718096] mt-1'>
          Manage available test types and track their status
        </p>
      </div>

      <Tabs defaultValue='water' className='space-y-6'>
        <TabsList className='bg-white border border-[#E7EAED]'>
          <TabsTrigger
            value='water'
            className='data-[state=active]:bg-[#0B5F6F] data-[state=active]:text-white'
          >
            Water Quality
          </TabsTrigger>
          <TabsTrigger
            value='soil'
            className='data-[state=active]:bg-[#0B5F6F] data-[state=active]:text-white'
          >
            Soil Analysis
          </TabsTrigger>
        </TabsList>

        <TabsContent value='water' className='space-y-6'>
          {testCategories[0].tests.map((test) => (
            <Card key={test.id} className='border-[#E7EAED]'>
              <CardHeader className='pb-3'>
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle className='text-[#1A202C]'>{test.name}</CardTitle>
                    <CardDescription>Routine testing for water samples</CardDescription>
                  </div>
                  <Badge className='bg-[#D1FAE5] text-[#065F46]'>{test.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Completed This Month</p>
                    <div className='flex items-baseline gap-2'>
                      <p className='text-2xl font-bold text-[#1A202C]'>
                        {test.completed}
                      </p>
                      <CheckCircle className='w-4 h-4 text-[#10B981]' />
                    </div>
                  </div>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Pending</p>
                    <div className='flex items-baseline gap-2'>
                      <p className='text-2xl font-bold text-[#1A202C]'>{test.pending}</p>
                      <Clock className='w-4 h-4 text-[#E8A73C]' />
                    </div>
                  </div>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Pass Rate</p>
                    <p className='text-2xl font-bold text-[#1A202C]'>98%</p>
                  </div>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Avg. Time</p>
                    <p className='text-2xl font-bold text-[#1A202C]'>4.2h</p>
                  </div>
                </div>

                <div className='flex gap-2'>
                  <Button
                    variant='outline'
                    className='border-[#E7EAED] text-[#0B5F6F] hover:bg-[#F8FAFB] bg-transparent'
                  >
                    <Eye className='w-4 h-4 mr-2' />
                    View Results
                  </Button>
                  <Button
                    variant='outline'
                    className='border-[#E7EAED] text-[#E8A73C] hover:bg-[#FEF3C7] bg-transparent'
                  >
                    <Download className='w-4 h-4 mr-2' />
                    Export Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value='soil' className='space-y-6'>
          {testCategories[1].tests.map((test) => (
            <Card key={test.id} className='border-[#E7EAED]'>
              <CardHeader className='pb-3'>
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle className='text-[#1A202C]'>{test.name}</CardTitle>
                    <CardDescription>
                      Comprehensive soil analysis services
                    </CardDescription>
                  </div>
                  <Badge className='bg-[#D1FAE5] text-[#065F46]'>{test.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Completed This Month</p>
                    <div className='flex items-baseline gap-2'>
                      <p className='text-2xl font-bold text-[#1A202C]'>
                        {test.completed}
                      </p>
                      <CheckCircle className='w-4 h-4 text-[#10B981]' />
                    </div>
                  </div>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Pending</p>
                    <div className='flex items-baseline gap-2'>
                      <p className='text-2xl font-bold text-[#1A202C]'>{test.pending}</p>
                      <Clock className='w-4 h-4 text-[#E8A73C]' />
                    </div>
                  </div>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Pass Rate</p>
                    <p className='text-2xl font-bold text-[#1A202C]'>97%</p>
                  </div>
                  <div>
                    <p className='text-xs text-[#718096] mb-1'>Avg. Time</p>
                    <p className='text-2xl font-bold text-[#1A202C]'>6.5h</p>
                  </div>
                </div>

                <div className='flex gap-2'>
                  <Button
                    variant='outline'
                    className='border-[#E7EAED] text-[#0B5F6F] hover:bg-[#F8FAFB] bg-transparent'
                  >
                    <Eye className='w-4 h-4 mr-2' />
                    View Results
                  </Button>
                  <Button
                    variant='outline'
                    className='border-[#E7EAED] text-[#E8A73C] hover:bg-[#FEF3C7] bg-transparent'
                  >
                    <Download className='w-4 h-4 mr-2' />
                    Export Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </Card>
  );
}
