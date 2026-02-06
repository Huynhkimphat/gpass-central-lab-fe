import { cn } from '@/lib/utils';
import {
  ContainerAfterTested,
  MoreInformation,
  Objective,
  PaymentMethod,
  ReportLanguage,
  SampleTemperature,
  TRInformChannel,
  TestMethod,
  TestReportTransfer,
} from '@/types/central-lab-form';

import { ApplicationContent } from '../app/(form)/application/new/_lib/type';
import DisplayCheckboxField from './application-detail/display-checkbox-field';
import DisplayTextField from './application-detail/display-text-field';
import PrintView from './print-view';

export default function FormPrintViewContent({
  application,
}: {
  application: ApplicationContent;
}) {
  const step1 = application?.step1ServiceSelection;
  const step2 = application?.step2ApplicantInformation;
  const step3 = application?.step3Sample;
  const step4 = application?.step4SummaryAndSubmit;
  return (
    <div id='printable-form' className='w-fit mx-auto'>
      <PrintView className='shadow-none border-none'>
        <PrintView.Header />
        <PrintView.Title />
        <PrintView.Branches selectedBranch={step1?.centralLabBranch} />

        <PrintView.InfoGrid>
          {/* Row 1-6: Report Info & Delivery */}
          <PrintView.Section
            title='ชื่อบริษัทและที่อยู่ที่ระบุในใบรายงานผล / Company name and address for Test report'
            colSpan={9}
            rowSpan={6}
          >
            <div className={cn('space-y-2', 'cla-review-form-section-field-label')}>
              <div className='flex gap-4'>
                <span>ต้องการในรายงานผลเป็น :</span>
                <div className='flex gap-4'>
                  <DisplayCheckboxField
                    isSelected={step3?.requiredReportIn?.includes(ReportLanguage.TH)}
                    label='ไทย / Thai'
                  />
                  <DisplayCheckboxField
                    isSelected={step3?.requiredReportIn?.includes(ReportLanguage.EN)}
                    label='อังกฤษ / English'
                  />
                </div>
              </div>
              <DisplayTextField
                label='ชื่อ-ที่อยู่ (ภาษาไทย/Thai)'
                value={`${step2?.companyNameTh || ''} ${step2?.companyAddressTh || ''}`}
              />
              <div className='border-b border-foreground border-dotted h-4 w-full' />

              <DisplayTextField
                label='ชื่อ-ที่อยู่ (อังกฤษ/English)'
                value={`${step2?.companyNameEn || ''} ${step2?.companyAddressEn || ''}`}
              />
              <div className='border-b border-foreground border-dotted h-4 w-full' />
            </div>
          </PrintView.Section>

          <PrintView.Section
            title='ผลฉบับจริง / Original TR Transfer'
            colSpan={3}
            rowSpan={6}
          >
            <div className={cn('space-y-1', 'cla-review-form-section-field-label')}>
              <DisplayCheckboxField
                isSelected={step3?.testReportTransfer === TestReportTransfer.BY_HAND}
                label='มารับด้วยตัวเอง / By hand'
              />
              <p className='font-bold text-center mt-2'>ส่งทางไปรษณีย์ / By post</p>
              <div className='space-y-1'>
                <DisplayCheckboxField
                  isSelected={
                    step3?.testReportTransfer === TestReportTransfer.REPORT_ADDRESS
                  }
                  label='ตามที่อยู่ในรายงานผล'
                />
                <DisplayCheckboxField
                  isSelected={
                    step3?.testReportTransfer === TestReportTransfer.INVOICE_ADDRESS
                  }
                  label='ตามที่อยู่ในใบกำกับภาษี'
                />
                <div className='flex flex-col gap-1'>
                  <DisplayCheckboxField
                    isSelected={step3?.testReportTransfer === TestReportTransfer.OTHER}
                    label='ตามที่อยู่อื่นๆ (ระบุหมายเหตุ)'
                  />
                  {step3?.testReportTransfer === TestReportTransfer.OTHER && (
                    <div className='pdf-text-underline text-[10px] ml-6'>
                      {step3?.byPostAddress}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </PrintView.Section>

          {/* Row 7-10: Invoice & Notifications & Price Quote */}
          {/* Billing Information section removed per requirements */}
          <PrintView.Section
            title='ชื่อบริษัทและที่อยู่ที่ระบุในใบกำกับภาษี / Company name and address for Tax invoice'
            colSpan={9}
            rowSpan={3}
          >
            <div
              className={cn(
                'grid grid-cols-[auto,1fr,auto,1fr] gap-x-2 gap-y-1',
                'cla-review-form-section-field-label'
              )}
            >
              <span className='whitespace-nowrap'>เลขประจำตัวผู้เสียภาษี :</span>
              <div className='pdf-text-underline'></div>
              <span className='whitespace-nowrap'>สาขาที่ :</span>
              <div className='pdf-text-underline'></div>
            </div>
            <div className='pdf-text-underline min-h-4 mt-2'></div>
            <div className='pdf-text-underline min-h-4 mt-2'></div>
          </PrintView.Section>

          <PrintView.Section title='การแจ้งผลทดสอบ / TR Inform' colSpan={3} rowSpan={2}>
            <div
              className={cn(
                'grid grid-cols-2 gap-x-2 gap-y-1 mt-1',
                'cla-review-form-section-field-label'
              )}
            >
              <DisplayCheckboxField
                isSelected={step3?.trInform === TRInformChannel.EMAIL}
                label='E-mail'
              />
              <DisplayCheckboxField
                isSelected={step3?.trInform === TRInformChannel.FAX}
                label='Fax'
              />
              <DisplayCheckboxField
                isSelected={step3?.trInform === TRInformChannel.LINE}
                label='LINE'
                className='col-span-2'
              />
            </div>
          </PrintView.Section>

          <PrintView.Section title='อ้างอิงราคาจาก / Price Quote' colSpan={3} rowSpan={2}>
            <div
              className={cn(
                'flex items-baseline gap-1',
                'cla-review-form-section-field-label'
              )}
            >
              <span>Quotation no.:</span>
              <span className='flex-1 border-b border-foreground border-dotted'></span>
            </div>
          </PrintView.Section>

          {/* Row 11-20: Contact Person, Objective, Sale, More Info */}
          <PrintView.Section
            title='ผู้ติดต่อ / Contact person :'
            colSpan={3}
            rowSpan={10}
          >
            <div className={cn('space-y-1', 'cla-review-form-section-field-label')}>
              <DisplayTextField
                label='ชื่อ-สกุล / Name'
                value={step2?.contactPersonName}
              />
              <DisplayTextField
                label='ตำแหน่ง / Position'
                value={step2?.contactPersonPotision}
              />
              <DisplayTextField label='โทรศัพท์ / Tel' value={step2?.contactPersonTel} />
              <DisplayTextField label='โทรสาร / Fax' value={step2?.contactPersonFax} />
              <DisplayTextField
                label='มือถือ / Mobile'
                value={step2?.contactPersonMobile}
              />
              <DisplayTextField
                label='ไลน์ / LINE ID'
                value={step2?.contactPersonLineId}
              />
              <DisplayTextField
                label='อีเมล์ / E-mail'
                value={step2?.contactPersonEmail}
              />
              <div className='border-b border-foreground border-dotted h-3 mt-1' />
              <div className='border-b border-foreground border-dotted h-3 mt-1' />
            </div>
          </PrintView.Section>

          <PrintView.Section title='วัตถุประสงค์ / Objective :' colSpan={6} rowSpan={4}>
            <div
              className={cn(
                'grid grid-cols-2 gap-x-4 gap-y-1',
                'cla-review-form-section-field-label'
              )}
            >
              <DisplayCheckboxField
                isSelected={step3?.objectives?.includes(Objective.THAI_FDA_SUBMIT)}
                label='เพื่อยื่น ขอ อย. / Thai FDA submit'
              />
              <DisplayCheckboxField
                isSelected={step3?.objectives?.includes(Objective.GENERAL_INFORMATION)}
                label='เพื่อทราบผล / General information'
              />
              <DisplayCheckboxField
                isSelected={step3?.objectives?.includes(Objective.HEALTH_CERTIFICATE)}
                label='ขอใบรับรองสุขอนามัย / Health Certificate'
              />
              <DisplayCheckboxField
                isSelected={step3?.objectives?.includes(Objective.RESEARCH)}
                label='งานวิจัย / Research'
              />
              <DisplayCheckboxField
                isSelected={step3?.objectives?.includes(Objective.DOMESTIC_CONSUME)}
                label='จำหน่ายในประเทศ / Domestic Consume'
              />
              <div className='flex flex-col gap-1'>
                <DisplayCheckboxField
                  isSelected={step3?.objectives?.includes(Objective.OTHER)}
                  label='อื่นๆ / Other :'
                />
                {step3?.objectives?.includes(Objective.OTHER) && (
                  <div className='pdf-text-underline text-[10px] ml-6'>
                    {step3?.objectivesOther}
                  </div>
                )}
              </div>
              <div className='flex flex-col gap-1'>
                <DisplayCheckboxField
                  isSelected={step3?.objectives?.includes(Objective.EXPORT_TO_COUNTRY)}
                  label='ส่งออก / Export to Country :'
                />
                {step3?.objectives?.includes(Objective.EXPORT_TO_COUNTRY) && (
                  <div className='pdf-text-underline text-[10px] ml-6'>
                    {step3?.objectivesOther}
                  </div>
                )}
              </div>
            </div>
          </PrintView.Section>

          <PrintView.Section
            title='เจ้าหน้าที่งานขายที่ติดต่อ / Contact Person (Sale)'
            colSpan={3}
            rowSpan={3}
          >
            <div
              className={cn(
                'flex items-baseline gap-1',
                'cla-review-form-section-field-label'
              )}
            >
              <span>Name:</span>
              <span className='flex-1 border-b border-foreground border-dotted'></span>
            </div>
          </PrintView.Section>

          <PrintView.Section
            title='ข้อมูลเพิ่มเติม / More information :'
            colSpan={9}
            rowSpan={6}
          >
            <div className={cn('space-y-1', 'cla-review-form-section-field-label')}>
              <div className='flex flex-col gap-1'>
                <DisplayCheckboxField
                  isSelected={step3?.moreInformation?.includes(
                    MoreInformation.SHOW_STANDARD_LIMITATION
                  )}
                  label='กรณีต้องการระบุค่ามาตรฐาน (โปรดระบุ) / Show Standard Limitation (please specify)'
                />
                {step3?.moreInformation?.includes(
                  MoreInformation.SHOW_STANDARD_LIMITATION
                ) && (
                  <div className='pdf-text-underline min-h-3 ml-6'>
                    {step3?.standardLimitation}
                  </div>
                )}
              </div>
              <DisplayCheckboxField
                isSelected={step3?.moreInformation?.includes(
                  MoreInformation.SHOW_STANDARD_VALUES_AND_STATEMENT_OF_CONFORMITY
                )}
                label='กรณีต้องการค่ามาตรฐานเพื่อตัดสินผลทดสอบ (คิดค่าธรรมเนียม) / Show Standard Values and Statement of Conformity (Charge)'
              />
              <DisplayCheckboxField
                isSelected={step3?.moreInformation?.includes(
                  MoreInformation.THE_MEASUREMENT_UNCERTAINTY
                )}
                label='ค่าความไม่แน่นอนของผลทดสอบ (คิดค่าธรรมเนียม) / The measurement uncertainty (Charge)'
              />
            </div>
          </PrintView.Section>

          {/* Row 21-24: Logistics Details */}
          <PrintView.Section title='การชำระเงิน / Payment :' colSpan={3} rowSpan={4}>
            <div
              className={cn(
                'grid grid-cols-2 gap-1',
                'cla-review-form-section-field-label'
              )}
            >
              <DisplayCheckboxField
                isSelected={step3?.payment === PaymentMethod.CASH}
                label='เงินสด / Cash'
              />
              <DisplayCheckboxField
                isSelected={step3?.payment === PaymentMethod.CREDIT}
                label='เครดิต / Credit'
              />
              <DisplayCheckboxField
                isSelected={step3?.payment === PaymentMethod.CHEQUE}
                label='เช็ค / Cheque'
              />
              <DisplayCheckboxField
                isSelected={step3?.payment === PaymentMethod.TRANSFER}
                label='เงินโอน / Transfer'
              />
              <DisplayCheckboxField
                isSelected={step3?.payment === PaymentMethod.CREDIT_CARD}
                label='บัตรเครดิต / Credit Card'
                className='col-span-2'
              />
            </div>
          </PrintView.Section>

          <PrintView.Section
            title='ตัวอย่าง / ภาชนะที่ส่งทดสอบ : Sample / Container after tested'
            colSpan={5}
            rowSpan={4}
          >
            <div className={cn('space-y-1', 'cla-review-form-section-field-label')}>
              <DisplayCheckboxField
                isSelected={
                  step3?.containerAfterTested === ContainerAfterTested.SAMPLE_RETURN
                }
                label='ขอรับคืนตัวอย่าง / Sample return (ภายใน 15 วันหลังส่งตัวอย่าง)'
              />
              <DisplayCheckboxField
                isSelected={
                  step3?.containerAfterTested === ContainerAfterTested.CONTAINER_RETURN
                }
                label='ขอรับคืนภาชนะบรรจุ / Container return only'
              />
              <DisplayCheckboxField
                isSelected={
                  step3?.containerAfterTested === ContainerAfterTested.NO_RETURN
                }
                label='ไม่รับคืน / No return'
              />
            </div>
          </PrintView.Section>

          <PrintView.Section
            title='อุณหภูมิขณะรับตัวอย่าง / Temperature at Sample Received :'
            colSpan={4}
            rowSpan={4}
          >
            <div className={cn('space-y-1', 'cla-review-form-section-field-label')}>
              <DisplayCheckboxField
                isSelected={step3?.temperatureAtSampleReceived === SampleTemperature.ROOM}
                label='อุณหภูมิห้อง / Room temperature'
              />
              <DisplayCheckboxField
                isSelected={
                  step3?.temperatureAtSampleReceived === SampleTemperature.CHILLED
                }
                label='แช่เย็น / Chilled'
              />
              <DisplayCheckboxField
                isSelected={
                  step3?.temperatureAtSampleReceived === SampleTemperature.FROZEN
                }
                label='แช่แข็ง / Frozen'
              />
            </div>
          </PrintView.Section>

          {/* Row 25-26: Sample Delivery Means */}
          <PrintView.SampleDeliveryMeans
            deliveryMeans={step3?.sampleDeliveryMeans}
            deliveryMeansOther={step3?.sampleDeliveryMeansOther}
          />

          {/* Row 6: Sample Table */}
          <PrintView.SampleTable sampleList={step3?.sampleList} />

          {/* Row 7: Method & Remark & Totals */}
          <PrintView.Section
            title='วิธีการทดสอบ / Test method :'
            colSpan={9}
            rowSpan={1}
            layout='horizontal'
          >
            <div
              className={cn(
                'flex gap-4 w-full items-center',
                'cla-review-form-section-field-label'
              )}
            >
              <DisplayCheckboxField
                isSelected={step3?.testMethod === TestMethod.LAB}
                label='วิธีของห้องปฏิบัติการ / Laboratory method'
              />
              <DisplayCheckboxField
                isSelected={step3?.testMethod === TestMethod.CUSTOMER}
                label='วิธีของลูกค้า / Customer method (โปรดระบุ)'
              />
            </div>
          </PrintView.Section>

          <PrintView.Section title='' colSpan={3} rowSpan={3} className='p-0'>
            <div
              className={cn(
                'grid grid-cols-[1fr,auto] h-full',
                'cla-review-form-section-field-label'
              )}
            >
              <div className='flex flex-col'>
                <div className='border-b border-foreground p-1 flex justify-between items-center'>
                  <span>ราคา / Price</span>
                </div>
                <div className='border-b border-foreground p-1 flex justify-between items-center'>
                  <span>Vat 7%</span>
                </div>
                <div className='p-1 flex justify-between font-bold items-center'>
                  <span>รวม / Total</span>
                </div>
              </div>
            </div>
          </PrintView.Section>

          <PrintView.Section
            title='หมายเหตุ/Remark :'
            colSpan={9}
            rowSpan={2}
            layout='horizontal'
          >
            <div className='flex-1 flex flex-col h-full justify-start px-1'>
              {step3?.remark}
              <div className='border-b border-foreground border-dotted w-full py-1' />
              <div className='border-b border-foreground border-dotted w-full py-1' />
            </div>
          </PrintView.Section>

          {/* Row 8: Footer */}
          <PrintView.Footer sendBy={step4?.sendBy} tel={step2?.contactPersonTel} />
        </PrintView.InfoGrid>
        <PrintView.DocumentNumber />
      </PrintView>
    </div>
  );
}
