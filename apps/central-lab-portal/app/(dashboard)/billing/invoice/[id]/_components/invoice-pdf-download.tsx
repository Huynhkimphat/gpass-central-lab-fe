'use client';

import { useState } from 'react';

import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { Download, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { InvoiceStatusConfig, PaymentMethodConfig } from '../../../transactions/_lib/config';
import type { InvoiceData } from '../../../transactions/_lib/type';
import {
  formatCurrency,
  formatTransactionDate,
} from '../../../transactions/_lib/utils';

interface InvoicePdfDownloadProps {
  invoice: InvoiceData;
}

export function InvoicePdfDownload({ invoice }: InvoicePdfDownloadProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPdf = async () => {
    setIsGenerating(true);

    try {
      // Create a temporary container for the invoice content
      const container = document.createElement('div');
      container.id = 'invoice-pdf-content';
      container.style.cssText = `
        position: absolute;
        left: -9999px;
        top: 0;
        width: 800px;
        padding: 40px;
        background: white;
        font-family: system-ui, -apple-system, sans-serif;
      `;

      const statusConfig = InvoiceStatusConfig[invoice.status];
      const paymentMethodLabel = invoice.paymentMethod
        ? PaymentMethodConfig[invoice.paymentMethod]?.label
        : 'N/A';

      // Build the HTML content
      container.innerHTML = `
        <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <h1 style="font-size: 28px; font-weight: bold; margin: 0 0 4px 0;">INVOICE</h1>
            <p style="color: #666; margin: 0;">${invoice.invoiceNumber}</p>
          </div>
          <div style="padding: 8px 16px; background: ${statusConfig.variant === 'success' ? '#dcfce7' : statusConfig.variant === 'destructive' ? '#fee2e2' : '#f3f4f6'}; border-radius: 6px;">
            <span style="font-weight: 600; color: ${statusConfig.variant === 'success' ? '#166534' : statusConfig.variant === 'destructive' ? '#dc2626' : '#374151'};">${statusConfig.label}</span>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 32px;">
          <div>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0; text-transform: uppercase;">From</p>
            <p style="font-weight: 600; margin: 0;">${invoice.from}</p>
            ${invoice.fromAddress ? `<p style="color: #666; margin: 4px 0 0 0; font-size: 14px;">${invoice.fromAddress}</p>` : ''}
          </div>
          <div>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0; text-transform: uppercase;">To</p>
            <p style="font-weight: 600; margin: 0;">${invoice.toName}</p>
            <p style="color: #666; margin: 4px 0 0 0; font-size: 14px;">${invoice.toEmail}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 32px; padding: 16px; background: #f9fafb; border-radius: 8px;">
          <div>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0;">Invoice Date</p>
            <p style="font-weight: 500; margin: 0;">${formatTransactionDate(invoice.createdAt)}</p>
          </div>
          <div>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0;">Payment Date</p>
            <p style="font-weight: 500; margin: 0;">${invoice.paymentDate ? formatTransactionDate(invoice.paymentDate) : 'Not paid'}</p>
          </div>
          <div>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0;">Payment Method</p>
            <p style="font-weight: 500; margin: 0;">${paymentMethodLabel}</p>
          </div>
          <div>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0;">Order Ref</p>
            <p style="font-weight: 500; margin: 0;">${invoice.orderRef || 'N/A'}</p>
          </div>
        </div>

        ${invoice.memo ? `
        <div style="margin-bottom: 24px; padding: 12px; background: #fffbeb; border-radius: 6px; border-left: 3px solid #f59e0b;">
          <p style="color: #666; font-size: 12px; margin: 0 0 4px 0;">Memo</p>
          <p style="margin: 0;">${invoice.memo}</p>
        </div>
        ` : ''}

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <thead>
            <tr style="background: #f3f4f6;">
              <th style="text-align: left; padding: 12px; font-size: 12px; color: #666; font-weight: 600;">Date</th>
              <th style="text-align: left; padding: 12px; font-size: 12px; color: #666; font-weight: 600;">Description</th>
              <th style="text-align: right; padding: 12px; font-size: 12px; color: #666; font-weight: 600;">Qty</th>
              <th style="text-align: right; padding: 12px; font-size: 12px; color: #666; font-weight: 600;">Unit Price</th>
              <th style="text-align: right; padding: 12px; font-size: 12px; color: #666; font-weight: 600;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${invoice.items
              .map(
                (item) => `
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 12px; font-size: 14px;">${formatTransactionDate(item.date)}</td>
                <td style="padding: 12px;">
                  <p style="font-weight: 500; margin: 0;">${item.name}</p>
                  ${item.description ? `<p style="color: #666; font-size: 12px; margin: 4px 0 0 0;">${item.description}</p>` : ''}
                </td>
                <td style="text-align: right; padding: 12px; font-size: 14px;">${item.quantity}</td>
                <td style="text-align: right; padding: 12px; font-size: 14px;">${formatCurrency(item.unitPrice)}</td>
                <td style="text-align: right; padding: 12px; font-size: 14px; font-weight: 500;">${formatCurrency(item.price)}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <div style="display: flex; justify-content: flex-end;">
          <div style="width: 280px;">
            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="color: #666;">Subtotal</span>
              <span>${formatCurrency(invoice.subtotal)}</span>
            </div>
            ${invoice.tax && invoice.tax > 0 ? `
            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="color: #666;">Tax ${invoice.taxRate ? `(${(invoice.taxRate * 100).toFixed(0)}%)` : ''}</span>
              <span>${formatCurrency(invoice.tax)}</span>
            </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; padding: 12px 0; font-weight: 600; font-size: 18px;">
              <span>Total Due</span>
              <span>${formatCurrency(invoice.totalDue)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 8px 0;">
              <span style="color: #666;">Amount Paid</span>
              <span style="color: #16a34a;">${formatCurrency(invoice.amountPaid)}</span>
            </div>
            ${invoice.amountRemaining > 0 ? `
            <div style="display: flex; justify-content: space-between; padding: 8px 0;">
              <span style="color: #666;">Amount Remaining</span>
              <span style="color: #ea580c; font-weight: 600;">${formatCurrency(invoice.amountRemaining)}</span>
            </div>
            ` : ''}
          </div>
        </div>

        <div style="margin-top: 48px; text-align: center; color: #666; font-size: 12px;">
          <p style="margin: 0;">Thank you for your business!</p>
          <p style="margin: 8px 0 0 0;">Central Lab Portal</p>
        </div>
      `;

      document.body.appendChild(container);

      // Wait for fonts and images to load
      await document.fonts.ready;

      // Capture the element using html2canvas
      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      // Remove the temporary container
      document.body.removeChild(container);

      const imgData = canvas.toDataURL('image/png');

      // Initialize jsPDF with A4 format
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgProps = pdf.getImageProperties(imgData);
      const imgWidth = pdfWidth - 20; // 10mm margin on each side
      const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

      // Center the image
      const xOffset = 10;
      let yOffset = 10;

      // Handle multi-page if content is too long
      if (imgHeight > pdfHeight - 20) {
        const pageHeight = pdfHeight - 20;
        const totalPages = Math.ceil(imgHeight / pageHeight);

        for (let i = 0; i < totalPages; i++) {
          if (i > 0) {
            pdf.addPage();
          }
          const sourceY = i * pageHeight * (imgProps.width / imgWidth);
          const sourceHeight = Math.min(
            pageHeight * (imgProps.width / imgWidth),
            imgProps.height - sourceY
          );

          pdf.addImage(
            imgData,
            'PNG',
            xOffset,
            yOffset,
            imgWidth,
            (sourceHeight * imgWidth) / imgProps.width,
            undefined,
            'FAST'
          );
        }
      } else {
        pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);
      }

      // Download the PDF
      pdf.save(`invoice-${invoice.invoiceNumber}-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button onClick={handleDownloadPdf} disabled={isGenerating} className='flex-1'>
      {isGenerating ? (
        <>
          <Loader2 className='mr-2 size-4 animate-spin' />
          Generating...
        </>
      ) : (
        <>
          <Download className='mr-2 size-4' />
          Download PDF
        </>
      )}
    </Button>
  );
}
