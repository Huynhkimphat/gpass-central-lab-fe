'use client';

import { useMemo, useState } from 'react';

import { ArrowRight, Check, Download, Search } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

import { categories, pricingItems } from '../_lib/dummy';

export default function PricingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    return pricingItems.filter((item) => {
      const matchesSearch =
        item.testItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.testItem.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'All' ||
        item.testItem.title.toLowerCase().includes(activeCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className='flex flex-col h-full gap-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Lab Test Pricing</h1>
          <p className='text-sm text-muted-foreground mt-1'>
            Browse available tests and their pricing information
          </p>
        </div>
        <div className='flex gap-2'>
          <Button variant='outline' className='gap-2'>
            <Download className='size-4' />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-4 flex-1 min-h-0'>
          {/* ACTION BAR */}
          <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
            <div className='flex flex-wrap bg-muted/50 p-1 rounded-lg border border-border w-fit'>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-3 py-1.5 text-sm font-medium rounded-md transition-all',
                    activeCategory === cat
                      ? 'bg-card text-card-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-card-foreground'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className='relative w-full md:w-64'>
              <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground' />
              <Input
                placeholder='Search resources...'
                className='pl-9 bg-card border-border text-card-foreground placeholder:text-muted-foreground h-9'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* STICKY TABLE CONTAINER */}
          <div className='relative overflow-hidden rounded-xl border border-border shadow-sm flex-1'>
            <div className='max-h-[800px] overflow-auto'>
              <Table>
                <TableHeader className='sticky top-0 z-10 bg-card/95 backdrop-blur-md shadow-[0_1px_0_0_var(--color-border)]'>
                  <TableRow className='hover:bg-transparent border-none'>
                    <TableHead className='text-xs font-semibold text-muted-foreground h-12 uppercase tracking-wide pl-6'>
                      Resource
                    </TableHead>
                    <TableHead className='text-xs font-semibold text-muted-foreground h-12 uppercase tracking-wide'>
                      Specifications
                    </TableHead>
                    <TableHead className='text-xs font-semibold text-muted-foreground h-12 uppercase tracking-wide text-right pr-6'>
                      Price
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                      <TableRow
                        key={item.no}
                        className='group hover:bg-muted/30 transition-colors border-border'
                      >
                        {/* RESOURCE */}
                        <TableCell className='py-6 pl-6 align-top w-[50%]'>
                          <div className='flex flex-col gap-1'>
                            <div className='flex items-center gap-2'>
                              <span className='text-sm font-semibold text-card-foreground border-b border-transparent group-hover:border-primary/50 transition-all'>
                                {item.testItem.title}
                              </span>
                              {item.testItem.subItems && (
                                <Badge className='bg-accent text-accent-dark border-none font-medium text-[10px] px-1.5 py-0 rounded uppercase tracking-tight'>
                                  Included
                                </Badge>
                              )}
                            </div>
                            <p className='text-sm text-muted-foreground'>
                              {item.testItem.description}
                            </p>

                            {item.testItem.subItems && (
                              <div className='mt-4 space-y-2.5 border-l-2 border-muted ml-1 pl-4'>
                                {item.testItem.subItems.map((sub, i) => (
                                  <div
                                    key={i}
                                    className='flex items-center gap-2 text-xs text-muted-foreground group-hover:text-card-foreground transition-colors'
                                  >
                                    <Check className='w-3.5 h-3.5 text-primary' />
                                    {sub.text}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </TableCell>

                        {/* SPECS */}
                        <TableCell className='py-6 align-top w-[30%]'>
                          <div className='flex flex-col gap-5'>
                            <div className='space-y-1'>
                              <p className='text-[10px] font-semibold text-muted-foreground uppercase tracking-wide'>
                                Sample Size
                              </p>
                              <p className='text-sm font-medium text-card-foreground'>
                                {item.sampleRequired.text}
                              </p>
                            </div>
                            <div className='space-y-1'>
                              <p className='text-[10px] font-semibold text-muted-foreground uppercase tracking-wide'>
                                Processing
                              </p>
                              {item.testingTime.text === 'Call Now' ? (
                                <button className='flex items-center text-xs font-semibold text-secondary hover:brightness-90 transition-all gap-1.5 mt-1'>
                                  Contact Sales <ArrowRight className='w-3 h-3' />
                                </button>
                              ) : (
                                <p
                                  className={cn(
                                    'text-sm font-medium',
                                    item.testingTime.text === '—'
                                      ? 'text-muted-foreground'
                                      : 'text-card-foreground'
                                  )}
                                >
                                  {item.testingTime.text}
                                </p>
                              )}
                            </div>
                          </div>
                        </TableCell>

                        {/* PRICE */}
                        <TableCell className='py-6 pr-6 align-top text-right w-[20%]'>
                          <div className='flex flex-col items-end'>
                            <span className='text-base font-bold text-card-foreground'>
                              ฿{item.price}
                            </span>
                            <span className='text-xs text-muted-foreground font-medium'>
                              per unit
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        className='h-48 text-center text-sm text-muted-foreground'
                      >
                        No results found for "{searchQuery}"
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
