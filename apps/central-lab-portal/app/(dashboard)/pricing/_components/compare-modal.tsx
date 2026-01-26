'use client';

import React, { useMemo, useState } from 'react';

import { ArrowRight, Check, Download, Scale, Search, X } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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

import { pricingItems } from '../_lib/dummy';
import { PricingItem } from '../_lib/type';

export default function ComparePricing() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItems, setSelectedItems] = useState<PricingItem[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Filter Logic
  const filteredItems = useMemo(() => {
    return pricingItems.filter((item) => {
      const title = item.testItem.title.toLowerCase();
      const matchesSearch = title.includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'All' || title.includes(activeCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const toggleSelect = (item: PricingItem) => {
    setSelectedItems((prev) =>
      prev.find((i) => i.no === item.no)
        ? prev.filter((i) => i.no !== item.no)
        : prev.length < 3
          ? [...prev, item]
          : prev
    );
  };

  return (
    <div className='p-6 md:p-10 w-full max-w-6xl mx-auto space-y-6 bg-background text-foreground transition-colors'>
      {/* ACTION BAR */}
      <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
        <div className='flex flex-wrap bg-muted/50 p-1 rounded-lg border border-border'>
          {['All', 'Durian', 'Water', 'Soil'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-1.5 text-[13px] font-medium rounded-md transition-all',
                activeCategory === cat
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className='flex items-center gap-3'>
          <Input
            placeholder='Search...'
            className='w-64 bg-card border-input'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant='outline' className='border-border text-muted-foreground'>
            <Download className='w-4 h-4 mr-2' /> PDF
          </Button>
        </div>
      </div>

      {/* TABLE */}
      <div className='relative border border-border rounded-xl shadow-sm bg-card overflow-hidden'>
        <Table>
          <TableHeader className='sticky top-0 z-10 bg-card/95 backdrop-blur-md shadow-[0_1px_0_0_var(--color-border)]'>
            <TableRow className='hover:bg-transparent border-none'>
              <TableHead className='w-12 pl-6'></TableHead>
              <TableHead className='text-[11px] font-bold text-muted-foreground uppercase tracking-widest'>
                Resource
              </TableHead>
              <TableHead className='text-[11px] font-bold text-muted-foreground uppercase tracking-widest text-right pr-6'>
                Price
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item) => (
              <TableRow
                key={item.no}
                className='group hover:bg-muted/30 border-border transition-colors'
              >
                <TableCell className='pl-6'>
                  <Checkbox
                    checked={!!selectedItems.find((i) => i.no === item.no)}
                    onCheckedChange={() => toggleSelect(item)}
                    className='border-input data-[state=checked]:bg-primary data-[state=checked]:border-primary'
                  />
                </TableCell>
                <TableCell className='py-6 align-top'>
                  <div className='font-semibold text-[14px]'>{item.testItem.title}</div>
                  <div className='text-[13px] text-muted-foreground'>
                    {item.testItem.description}
                  </div>
                </TableCell>
                <TableCell className='py-6 pr-6 text-right align-top font-bold text-foreground'>
                  ฿{item.price}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* FLOATING COMPARE BAR (Vercel Style) */}
      {selectedItems.length > 0 && (
        <div className='fixed bottom-8 left-1/2 -translate-x-1/2 bg-foreground text-background px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300 z-50'>
          <div className='flex items-center gap-2'>
            <Scale className='w-4 h-4 text-primary' />
            <span className='text-sm font-medium'>
              {selectedItems.length} items selected
            </span>
          </div>
          <div className='h-4 w-[1px] bg-background/20' />
          <div className='flex gap-2'>
            <Button
              size='sm'
              onClick={() => setIsCompareOpen(true)}
              className='bg-primary text-primary-foreground hover:brightness-110 rounded-full h-8 px-4'
            >
              Compare Now
            </Button>
            <Button
              size='sm'
              variant='ghost'
              onClick={() => setSelectedItems([])}
              className='text-background hover:bg-background/10 rounded-full h-8 w-8 p-0'
            >
              <X className='w-4 h-4' />
            </Button>
          </div>
        </div>
      )}

      {/* COMPARE MODAL */}
      <Dialog open={isCompareOpen} onOpenChange={setIsCompareOpen}>
        <DialogContent className='max-w-4xl bg-card border-border shadow-2xl'>
          <DialogHeader>
            <DialogTitle className='text-xl font-bold'>Compare Services</DialogTitle>
          </DialogHeader>
          <div className='grid grid-cols-3 gap-6 py-6'>
            {selectedItems.map((item) => (
              <div
                key={item.no}
                className='space-y-6 p-4 rounded-xl bg-muted/20 border border-border relative'
              >
                <div className='space-y-1'>
                  <h4 className='font-bold text-foreground leading-tight'>
                    {item.testItem.title}
                  </h4>
                  <p className='text-xs text-muted-foreground uppercase font-bold tracking-widest'>
                    ฿{item.price}
                  </p>
                </div>

                <div className='space-y-4'>
                  <div>
                    <p className='text-[10px] font-bold text-muted-foreground uppercase mb-1'>
                      Sample Size
                    </p>
                    <p className='text-sm font-medium'>{item.sampleRequired.text}</p>
                  </div>
                  <div>
                    <p className='text-[10px] font-bold text-muted-foreground uppercase mb-1'>
                      Methodology
                    </p>
                    <ul className='space-y-2'>
                      {item.testItem.subItems?.map((sub, i) => (
                        <li
                          key={i}
                          className='text-xs flex items-start gap-2 text-foreground/80'
                        >
                          <Check className='w-3 h-3 text-primary mt-0.5' /> {sub.text}
                        </li>
                      )) || (
                        <li className='text-xs italic text-muted-foreground'>
                          Standard Analysis
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
