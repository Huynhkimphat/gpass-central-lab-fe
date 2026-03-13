'use client';

import Image from 'next/image';
import { Route } from 'next';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { FileQuestion, Loader2, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

import { searchApplicationByNumber } from '../_lib/actions';

export const SampleSearchForm = () => {
  const router = useRouter();
  const [applicationNumber, setApplicationNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicationNumber.trim()) return;

    setIsLoading(true);
    setIsNotFound(false);

    try {
      const result = await searchApplicationByNumber(applicationNumber);

      if (result?.data?.id) {
        // Success: Navigate to the sample-receive/[id] page
        router.push(`/sample-receive/${result.data.id}` as Route);
      } else {
        // Not found
        setIsNotFound(true);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Search error:', error);
      setIsNotFound(true);
      setIsLoading(false);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-4'>
      <Card className='w-full max-w-md shadow-lg border-muted/50'>
        <CardHeader className='text-center space-y-4'>
          <div className='flex justify-center mb-2'>
            <Image
              src='/central-lab/central-lab-logo.png'
              alt='Central Lab logo'
              width={100}
              height={100}
              priority
            />
          </div>
          <div>
            <CardTitle className='text-3xl font-bold'>Sample Search</CardTitle>
            <CardDescription className='text-base mt-2'>
              Enter the application number to view sample details
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='applicationNumber'>Application Number</Label>
              <div className='relative'>
                <Input
                  id='applicationNumber'
                  placeholder='e.g. CLA123456'
                  value={applicationNumber}
                  onChange={(e) => {
                    setApplicationNumber(e.target.value);
                    if (isNotFound) setIsNotFound(false);
                  }}
                  disabled={isLoading}
                  className={cn(
                    isNotFound && 'border-destructive focus-visible:ring-destructive'
                  )}
                />
                <Search className='absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
              </div>
            </div>

            <Button
              type='submit'
              className='w-full'
              disabled={isLoading || !applicationNumber.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  Searching...
                </>
              ) : (
                'Search'
              )}
            </Button>
          </form>

          {isNotFound && (
            <div className='mt-6 flex flex-col items-center justify-center p-6 border border-dashed rounded-lg bg-muted/50 text-center animate-in fade-in slide-in-from-top-2'>
              <FileQuestion className='h-12 w-12 text-muted-foreground mb-3' />
              <h3 className='text-lg font-semibold'>Application Not Found</h3>
              <p className='text-sm text-muted-foreground max-w-[200px]'>
                No application was found matching "{applicationNumber}".
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
