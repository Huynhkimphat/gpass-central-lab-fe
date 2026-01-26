'use client';

import { Download, Eye, MessageSquare } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const formsData = [
  {
    id: 1,
    name: 'Water Quality Report',
    submittedBy: 'John Smith',
    date: '2024-01-20',
    status: 'Approved',
    samples: 3,
  },
  {
    id: 2,
    name: 'Soil Analysis Form',
    submittedBy: 'Sarah Johnson',
    date: '2024-01-19',
    status: 'Pending Review',
    samples: 2,
  },
  {
    id: 3,
    name: 'Environmental Assessment',
    submittedBy: 'Mike Chen',
    date: '2024-01-18',
    status: 'Approved',
    samples: 5,
  },
];

const statusStyles = {
  Approved: 'bg-[#D1FAE5] text-[#065F46]',
  'Pending Review': 'bg-[#FEF3C7] text-[#92400E]',
  Rejected: 'bg-[#FEE2E2] text-[#7F1D1D]',
};

export default function FormsPage() {
  return (
    <Card size='sm' className='flex-1 p-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[#1A202C]'>Forms & Reports</h1>
        <p className='text-[#718096] mt-1'>
          View and manage submitted test forms and reports
        </p>
      </div>

      <div className='grid grid-cols-1 gap-6'>
        {formsData.map((form) => (
          <Card key={form.id} className='border-[#E7EAED]'>
            <CardHeader className='pb-4'>
              <div className='flex items-start justify-between'>
                <div className='flex-1'>
                  <CardTitle className='text-[#1A202C]'>{form.name}</CardTitle>
                  <CardDescription className='mt-1'>
                    Submitted by {form.submittedBy} on {form.date}
                  </CardDescription>
                </div>
                <Badge
                  className={`${statusStyles[form.status as keyof typeof statusStyles]} border-0`}
                >
                  {form.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-3 gap-4 mb-6'>
                <div>
                  <p className='text-xs text-[#718096] mb-1'>Samples Included</p>
                  <p className='text-lg font-semibold text-[#1A202C]'>{form.samples}</p>
                </div>
                <div>
                  <p className='text-xs text-[#718096] mb-1'>Form Type</p>
                  <p className='text-lg font-semibold text-[#1A202C]'>Laboratory</p>
                </div>
                <div>
                  <p className='text-xs text-[#718096] mb-1'>Last Updated</p>
                  <p className='text-lg font-semibold text-[#1A202C]'>{form.date}</p>
                </div>
              </div>

              {/* Comments Section */}
              <div className='bg-[#F8FAFB] border border-[#E7EAED] rounded-lg p-4 mb-6'>
                <p className='text-sm font-semibold text-[#1A202C] mb-2'>Comments</p>
                <p className='text-sm text-[#718096]'>
                  All parameters within acceptable ranges. Ready for final approval.
                </p>
              </div>

              {/* Actions */}
              <div className='flex gap-3'>
                <Button
                  variant='outline'
                  className='border-[#E7EAED] text-[#0B5F6F] hover:bg-[#F8FAFB] bg-transparent'
                >
                  <Eye className='w-4 h-4 mr-2' />
                  View Form
                </Button>
                <Button
                  variant='outline'
                  className='border-[#E7EAED] text-[#0B5F6F] hover:bg-[#F8FAFB] bg-transparent'
                >
                  <MessageSquare className='w-4 h-4 mr-2' />
                  Comments
                </Button>
                <Button
                  variant='outline'
                  className='border-[#E7EAED] text-[#E8A73C] hover:bg-[#FEF3C7] bg-transparent'
                >
                  <Download className='w-4 h-4 mr-2' />
                  Export PDF
                </Button>
                {form.status === 'Pending Review' && (
                  <>
                    <Button className='bg-[#10B981] hover:bg-[#059669] text-white ml-auto'>
                      Approve
                    </Button>
                    <Button
                      variant='outline'
                      className='border-[#FEE2E2] text-[#DC2626] bg-transparent'
                    >
                      Reject
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Card>
  );
}
