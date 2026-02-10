import { notFound } from 'next/navigation';

import {
  IconBuildingStore,
  IconCalendar,
  IconIdBadge,
  IconMail,
  IconMapPin,
  IconPhone,
  IconPlant,
  IconUser,
} from '@tabler/icons-react';

import { HeaderActions } from '@/components/layout/header-actions';
import PageHeaderText from '@/components/layout/page-header-text';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import ConfigWrapper from '@/providers/config-wrapper';

import { ApplicationSheet } from '../_components/application-sheet';
import { FarmLocationMap } from '../_components/farm-location-map';
import { getCustomerApplications, getCustomerDetail } from '../_lib/queries';
import type { CustomerDetailPageProps } from '../_lib/type';
import {
  formatDate,
  formatFarmSize,
  formatPhoneNumber,
  getApplicationStatusLabel,
  getApplicationStatusVariant,
  getApplicationTypeLabel,
  getCustomerInitials,
  getCustomerStatusLabel,
  getCustomerStatusVariant,
  getCustomerTypeLabel,
  getCustomerTypeVariant,
  getProvinceLabel,
  getResultLabel,
  getResultVariant,
} from '../_lib/utils';

export default async function CustomerDetailPage({ params }: CustomerDetailPageProps) {
  const { id } = await params;

  let customerData;
  let applications;

  try {
    const response = await getCustomerDetail(id);
    customerData = response.data;
    applications = await getCustomerApplications(id);
  } catch (error) {
    notFound();
  }

  return (
    <ConfigWrapper>
      <div className='flex flex-col h-full gap-6'>
        {/* Header */}
        <div className='flex items-start justify-between'>
          <div className='flex items-center gap-4'>
            <Avatar className='h-16 w-16'>
              <AvatarImage src={customerData.avatar} alt={customerData.name} />
              <AvatarFallback className='text-lg'>
                {getCustomerInitials(customerData)}
              </AvatarFallback>
            </Avatar>
            <div>
              <PageHeaderText
                title={customerData.name}
                description={customerData.email}
              />
              <div className='flex items-center gap-2 mt-2'>
                <Badge variant={getCustomerStatusVariant(customerData.status)}>
                  {getCustomerStatusLabel(customerData.status)}
                </Badge>
                <Badge variant={getCustomerTypeVariant(customerData.type)}>
                  {getCustomerTypeLabel(customerData.type)}
                </Badge>
              </div>
            </div>
          </div>
          <HeaderActions>
            <div className='flex gap-2'>
              <Button variant='outline'>Edit</Button>
              <Button>Create Application</Button>
            </div>
          </HeaderActions>
        </div>

        <div className='grid gap-6 md:grid-cols-3'>
          {/* Left Column - Customer Information */}
          <div className='md:col-span-1 space-y-6'>
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                {customerData.phoneNumber && (
                  <div className='flex items-start gap-3'>
                    <IconPhone className='h-5 w-5 text-muted-foreground mt-0.5' />
                    <div>
                      <div className='text-sm text-muted-foreground'>Phone</div>
                      <div className='font-medium'>
                        {formatPhoneNumber(customerData.phoneNumber)}
                      </div>
                    </div>
                  </div>
                )}

                {customerData.email && (
                  <div className='flex items-start gap-3'>
                    <IconMail className='h-5 w-5 text-muted-foreground mt-0.5' />
                    <div>
                      <div className='text-sm text-muted-foreground'>Email</div>
                      <div className='font-medium'>{customerData.email}</div>
                    </div>
                  </div>
                )}

                {customerData.lineId && (
                  <div className='flex items-start gap-3'>
                    <IconUser className='h-5 w-5 text-muted-foreground mt-0.5' />
                    <div>
                      <div className='text-sm text-muted-foreground'>Line ID</div>
                      <div className='font-medium font-mono'>{customerData.lineId}</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Location Information */}
            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                {customerData.province && (
                  <div className='flex items-start gap-3'>
                    <IconMapPin className='h-5 w-5 text-muted-foreground mt-0.5' />
                    <div>
                      <div className='text-sm text-muted-foreground'>Province</div>
                      <div className='font-medium'>
                        {getProvinceLabel(customerData.province)}
                      </div>
                    </div>
                  </div>
                )}

                {customerData.district && (
                  <div className='flex items-start gap-3'>
                    <IconMapPin className='h-5 w-5 text-muted-foreground mt-0.5' />
                    <div>
                      <div className='text-sm text-muted-foreground'>District</div>
                      <div className='font-medium'>{customerData.district}</div>
                    </div>
                  </div>
                )}

                {customerData.address && (
                  <div>
                    <div className='text-sm text-muted-foreground mb-1'>Address</div>
                    <div className='text-sm'>
                      {customerData.address}
                      {customerData.subDistrict && `, ${customerData.subDistrict}`}
                      {customerData.postalCode && ` ${customerData.postalCode}`}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Farm Location Map */}
            <FarmLocationMap
              farmLocation={customerData.farmLocation}
              farmName={customerData.name}
            />

            {/* Farm Information */}
            <Card>
              <CardHeader>
                <CardTitle>Farm Details</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                {customerData.farmSize && (
                  <div className='flex items-start gap-3'>
                    <IconPlant className='h-5 w-5 text-muted-foreground mt-0.5' />
                    <div>
                      <div className='text-sm text-muted-foreground'>Farm Size</div>
                      <div className='font-medium'>
                        {formatFarmSize(customerData.farmSize)}
                      </div>
                    </div>
                  </div>
                )}

                {customerData.certifications &&
                  customerData.certifications.length > 0 && (
                    <div className='flex items-start gap-3'>
                      <IconIdBadge className='h-5 w-5 text-muted-foreground mt-0.5' />
                      <div>
                        <div className='text-sm text-muted-foreground mb-2'>
                          Certifications
                        </div>
                        <div className='flex flex-wrap gap-1'>
                          {customerData.certifications.map((cert) => (
                            <Badge key={cert} variant='secondary'>
                              {cert}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                {customerData.assignedScientist && (
                  <div className='flex items-start gap-3'>
                    <IconUser className='h-5 w-5 text-muted-foreground mt-0.5' />
                    <div>
                      <div className='text-sm text-muted-foreground'>
                        Assigned Scientist
                      </div>
                      <div className='font-medium'>
                        {customerData.assignedScientist.name}
                      </div>
                      <div className='text-sm text-muted-foreground'>
                        {customerData.assignedScientist.email}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Metadata */}
            <Card>
              <CardHeader>
                <CardTitle>Metadata</CardTitle>
              </CardHeader>
              <CardContent className='space-y-3 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Created</span>
                  <span className='font-medium'>
                    {formatDate(customerData.createdAt)}
                  </span>
                </div>
                <Separator />
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Last Updated</span>
                  <span className='font-medium'>
                    {formatDate(customerData.updatedAt)}
                  </span>
                </div>
                <Separator />
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Last Application</span>
                  <span className='font-medium'>
                    {formatDate(customerData.lastApplicationDate)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Applications History */}
          <div className='md:col-span-2'>
            <Card className='h-full'>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <CardTitle>Application History</CardTitle>
                  <div className='flex items-center gap-4 text-sm'>
                    <div className='flex items-center gap-2'>
                      <IconBuildingStore className='h-4 w-4 text-muted-foreground' />
                      <span className='text-muted-foreground'>
                        {applications.length} applications
                      </span>
                    </div>
                    {customerData.pendingApplications &&
                      customerData.pendingApplications > 0 && (
                        <Badge variant='warning'>
                          {customerData.pendingApplications} pending
                        </Badge>
                      )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {applications.length === 0 ? (
                  <div className='text-center py-12 text-muted-foreground'>
                    <IconBuildingStore className='h-12 w-12 mx-auto mb-4 opacity-20' />
                    <p>No applications found</p>
                    <Button variant='outline' className='mt-4'>
                      Create First Application
                    </Button>
                  </div>
                ) : (
                  <div className='space-y-3'>
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className='flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors'
                      >
                        <div className='flex items-center gap-4'>
                          <div>
                            {/* Application ID as clickable link for quick-view */}
                            <ApplicationSheet application={app} />
                            <div className='text-xs text-muted-foreground mt-1'>
                              {getApplicationTypeLabel(app.type)}
                            </div>
                          </div>
                          <Separator orientation='vertical' className='h-8' />
                          <div className='flex items-center gap-2'>
                            <IconCalendar className='h-4 w-4 text-muted-foreground' />
                            <span className='text-sm text-muted-foreground'>
                              {formatDate(app.submittedDate)}
                            </span>
                          </div>
                        </div>
                        <div className='flex items-center gap-2'>
                          <Badge variant={getApplicationStatusVariant(app.status)}>
                            {getApplicationStatusLabel(app.status)}
                          </Badge>
                          {app.result && (
                            <Badge variant={getResultVariant(app.result)}>
                              {getResultLabel(app.result)}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ConfigWrapper>
  );
}
