'use client';

import { useEffect, useState } from 'react';

import Papa from 'papaparse';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface CSVViewerProps {
  fileUrl: string;
}

interface CSVData {
  headers: string[];
  rows: string[][];
}

export function CSVViewer({ fileUrl }: CSVViewerProps) {
  const [data, setData] = useState<CSVData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAndParseCSV() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(fileUrl);
        if (!response.ok) {
          throw new Error('Failed to fetch CSV file');
        }

        const text = await response.text();

        Papa.parse<string[]>(text, {
          complete: (result) => {
            if (result.data.length > 0) {
              const [headers, ...rows] = result.data;
              setData({
                headers: headers || [],
                rows: rows.filter((row) => row.some((cell) => cell.trim() !== '')),
              });
            }
            setLoading(false);
          },
          error: (err: Error) => {
            setError(err.message);
            setLoading(false);
          },
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load CSV');
        setLoading(false);
      }
    }

    fetchAndParseCSV();
  }, [fileUrl]);

  if (loading) {
    return (
      <div className='p-4'>
        <Skeleton className='mb-2 h-10 w-full' />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className='mb-2 h-8 w-full' />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className='flex h-full items-center justify-center'>
        <p className='text-destructive'>Error: {error}</p>
      </div>
    );
  }

  if (!data || data.rows.length === 0) {
    return (
      <div className='flex h-full items-center justify-center'>
        <p className='text-muted-foreground'>No data available in CSV file</p>
      </div>
    );
  }

  return (
    <ScrollArea className='h-full border rounded-xl'>
      <div className='p-4'>
        <Table>
          <TableHeader>
            <TableRow>
              {data.headers.map((header, idx) => (
                <TableHead key={idx}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.rows.map((row, rowIdx) => (
              <TableRow key={rowIdx}>
                {row.map((cell, cellIdx) => (
                  <TableCell key={cellIdx}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </ScrollArea>
  );
}
