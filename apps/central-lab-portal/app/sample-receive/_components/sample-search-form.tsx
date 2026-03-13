'use client';

import { Route } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  ArrowRight,
  Calendar,
  FileQuestion,
  Info,
  Loader2,
  Search,
  Tag,
} from 'lucide-react';

import { getStatusConfig } from '@/app/(dashboard)/application/_lib/config';
import { Badge } from '@/components/ui/badge';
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
import useFormatDate from '@/hooks/use-format-date';
import { useTranslation } from '@/providers/locale-context';
import { cn } from '@/lib/utils';

import { searchApplicationByNumber } from '../_lib/actions';

interface SearchResult {
  id: string;
  status: string;
  type: string;
  number: string;
  createdAt: number;
}

export const SampleSearchForm = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [applicationNumber, setApplicationNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const { formatDate } = useFormatDate();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicationNumber.trim()) return;

    setIsLoading(true);
    setIsNotFound(false);
    setSearchResult(null);

    try {
      const result = await searchApplicationByNumber(applicationNumber);

      if (result?.data?.id) {
        setSearchResult(result.data);
        setIsLoading(false);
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

  const handleResultClick = () => {
    if (searchResult?.id) {
      router.push(`/sample-receive/${searchResult.id}` as Route);
    }
  };

  const statusInfo = getStatusConfig(searchResult?.status as any);

  return (
    <div className='flex flex-col items-center justify-start pt-20 p-4 space-y-6'>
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
            <CardTitle className='text-3xl font-bold'>{t('features.sample_receive.search_title')}</CardTitle>
            <CardDescription className='text-base mt-2'>
              {t('features.sample_receive.search_subtitle')}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='applicationNumber'>{t('features.sample_receive.application_number_label')}</Label>
              <div className='relative'>
                <Input
                  id='applicationNumber'
                  placeholder={t('features.sample_receive.application_number_placeholder')}
                  value={applicationNumber}
                  onChange={(e) => {
                    setApplicationNumber(e.target.value);
                    if (isNotFound) setIsNotFound(false);
                    if (searchResult) setSearchResult(null);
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
                  {t('features.sample_receive.searching')}
                </>
              ) : (
                t('features.sample_receive.search_button')
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {isNotFound && (
        <Card className='w-full max-w-md shadow-md border-destructive/20 animate-in fade-in slide-in-from-bottom-4'>
          <CardContent className='flex flex-col items-center justify-center p-8 text-center'>
            <div className='p-3 bg-destructive/10 rounded-full text-destructive mb-4'>
              <FileQuestion className='h-8 w-8' />
            </div>
            <h3 className='text-lg font-bold'>{t('features.sample_receive.search_not_found_title')}</h3>
            <p className='text-sm text-muted-foreground mt-2 max-w-[250px]'>
              {t('features.sample_receive.search_not_found_desc', { number: applicationNumber })}
            </p>
          </CardContent>
        </Card>
      )}

      {searchResult && (
        <Card
          className='w-full max-w-md shadow-md border-primary/20 hover:border-primary cursor-pointer transition-all hover:shadow-lg animate-in fade-in slide-in-from-bottom-4 group gap-2'
          onClick={handleResultClick}
        >
          <CardHeader className='pb-2'>
            <div className='flex items-center gap-2'>
              <div className='p-2 bg-primary/10 rounded-full text-primary'>
                <Info className='h-4 w-4' />
              </div>
              <CardTitle className='text-lg font-bold'>{searchResult.number}</CardTitle>
            </div>
            <Badge variant={statusInfo.variant} className='capitalize'>
              {statusInfo.label}
            </Badge>
          </CardHeader>
          <CardContent className='pt-2'>
            <div className='grid grid-cols-2 gap-4 text-sm'>
              <div className='flex items-center gap-2 text-muted-foreground'>
                <Calendar className='h-4 w-4' />
                <span>{formatDate(searchResult.createdAt)}</span>
              </div>
              <div className='flex items-center gap-2 text-muted-foreground justify-end'>
                <Tag className='h-4 w-4' />
                <span className='capitalize'>{searchResult.type.replace(/_/g, ' ')}</span>
              </div>
            </div>
            <div className='mt-4 flex items-center justify-center text-primary font-medium text-sm group-hover:gap-2 transition-all'>
              {t('features.sample_receive.view_details')} <ArrowRight className='ml-2 h-4 w-4' />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
