import { get } from 'radash';

import { formatNumber } from '@/utils/number';
import { getApplicationList } from '../../application/_lib/queries';
import { ApplicationStatus } from '../../application/_lib/type';
import {
  getReportSummary,
  getRevenueData,
  getServiceDistribution
} from '../_lib/queries';
import { CentralLabRecord, CentralLabService, ReportApiRequestParam, ReportSearchParams } from '../_lib/type';
import { CompletionRatePieChart } from './charts/completion-rate-pie';
import { RevenueChart } from './charts/revenue';
import { ServiceDistributionChart } from './charts/service-distribution';
import { ReportFilters } from './report-filters';
import ReportHeader from './report-header';
import { ReportSummaryCards } from './report-summary-cards';
import { ReportTable } from './report-table';

interface ReportContentServerProps {
  apiParams: Partial<ReportApiRequestParam>;
  query: Partial<ReportSearchParams>;
}

export async function ReportContentServer({ apiParams }: ReportContentServerProps) {

  const response = await getApplicationList({...apiParams, status: ApplicationStatus.COMPLETED, with_content: true});

  const reportData = response.data

  console.log('data', reportData);

  const [summary, revenueData, serviceData] = await Promise.all([
    getReportSummary(apiParams),
    getRevenueData('month', apiParams.branch),
    getServiceDistribution(apiParams),
  ]);

    console.log('randomAmount', reportData);


  const formattedData: CentralLabRecord[] = (reportData || []).map((app) => {
    const applicant = app.content?.step2ApplicantInformation || {};
    const testResult = app.content?.testResults?.[0] || {};
    const serviceSelection = app.content?.step1ServiceSelection || {};

    const serviceType = get(app, 'content.step1ServiceSelection.labService', '--');
    
    return {
      id: app.id,
      applicationId: app.number,
      service: serviceType as CentralLabService,
      farmerName: applicant.contactPersonName || applicant.companyNameTh || '--',
      phoneNumber: applicant.contactPersonMobile || applicant.contactPersonTel || '--',
      createdDate: app.createdAt,
      branch: app.labBranch || '--',
      amount: serviceSelection.serviceTotalPrice ? `฿ ${formatNumber(Number(serviceSelection.serviceTotalPrice))}` : '--',
      approvedDate: app.updatedAt,
      approvedBy: 'Admin',
      receiptPaymentUrl: app.invoice ? `${app.invoice.host}/${app.invoice.path}` : null,
      status: 'approved',
      method: testResult.method || '--',
      testParameters: testResult.testItem || '--',
      resultValue: testResult.result || '--',
      unit: testResult.unit || '--',
      farmName: applicant.companyNameTh || '--',
    } as CentralLabRecord;
  });

  return (
    <div className='flex flex-col gap-4 flex-1 min-h-0 pb-2'>

      {/* Top Section: KPI Summary Cards & Charts */}
        <div id="kpi-cards" className='border-none shadow-none'>
          <ReportSummaryCards summary={summary} />
        </div>

        <div id="charts" className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
          <ServiceDistributionChart data={serviceData} />
          <CompletionRatePieChart data={summary} />
        </div>

      {/* Revenue Chart Full Width */}
      <div className='w-full'>
        <RevenueChart data={revenueData} serviceFilter={apiParams.service} />
      </div>

      {/* Filters */}
      <ReportFilters data={formattedData} />

      {/* Applications Table */}
      <ReportTable 
        data={formattedData}
        total={response.pagination?.total || 0}
        page={response.pagination?.page || 1}
        pageSize={response.pagination?.pageSize || 10}
      />
    </div>
  );
}

export function ReportContentSkeleton() {
  return (
    <div className='flex flex-col gap-4'>
      <ReportHeader />
      {/* Top Section Skeletons */}
      <div className='grid grid-cols-1 xl:grid-cols-2 gap-4'>
        {/* KPI Cards skeleton */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 h-full'>
          {[...Array(4)].map((_, i) => (
            <div key={i} className='rounded-xl border bg-card p-6 flex flex-col justify-between'>
              <div className='space-y-3'>
                <div className='flex justify-between'>
                  <div className='h-4 w-32 bg-muted animate-pulse rounded-xl' />
                  <div className='h-7 w-7 bg-muted animate-pulse rounded-md' />
                </div>
                <div className='h-8 w-24 bg-muted animate-pulse rounded-xl' />
                <div className='h-3 w-40 bg-muted animate-pulse rounded-xl' />
                <div className='h-3 w-28 bg-muted animate-pulse rounded-xl' />
              </div>
            </div>
          ))}
        </div>

        {/* Two chart skeletons vertically stacked */}
        <div className='flex flex-col gap-4'>
          {[...Array(2)].map((_, i) => (
            <div key={i} className='rounded-xl border bg-card p-6'>
              <div className='h-5 w-36 bg-muted animate-pulse rounded-xl mb-2' />
              <div className='h-3 w-52 bg-muted animate-pulse rounded-xl mb-6' />
              <div className='h-[140px] w-full bg-muted/50 animate-pulse rounded-xl' />
            </div>
          ))}
        </div>
      </div>

      {/* Wide chart skeleton */}
      <div className='rounded-xl border bg-card p-6 w-full'>
        <div className='h-5 w-40 bg-muted animate-pulse rounded-xl mb-2' />
        <div className='h-3 w-64 bg-muted animate-pulse rounded-xl mb-6' />
        <div className='h-[220px] w-full bg-muted/50 animate-pulse rounded-xl' />
      </div>
    </div>
  );
}
