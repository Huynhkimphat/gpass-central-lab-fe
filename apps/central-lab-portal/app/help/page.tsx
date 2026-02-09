import Image from 'next/image';

import { AlertCircle, BookOpen, FileText, FlaskConical, Search } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function HelpPage() {
  return (
    <div className='h-screen bg-background rounded-2xl text-foreground p-6 lg:p-10'>
      {/* Header Section */}
      <header className='max-w-6xl mx-auto mb-12 space-y-6'>
        <div className='space-y-2'>
          <div className='flex items-center gap-4'>
            <Image
              src='/central-lab/central-lab-logo.png'
              alt='Central Lab logo'
              width={60}
              height={60}
            />

            <div>
              <h1 className='text-3xl font-bold tracking-tight'>Support Center</h1>
              <p className='text-muted-foreground'>
                Search our laboratory knowledge base or browse categories below.
              </p>
            </div>
          </div>
        </div>

        <div className='relative max-w-2xl'>
          <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground' />
          <Input
            placeholder='Search for tests (e.g. Glucose), collection protocols, or error codes...'
            className='pl-10 h-12 bg-card border-border ring-offset-background focus-visible:ring-primary'
          />
        </div>
      </header>

      <main className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8'>
        {/* Quick Links Sidebar */}
        <aside className='lg:col-span-1 space-y-4'>
          <h2 className='text-sm font-semibold uppercase tracking-wider text-muted-foreground px-2'>
            Categories
          </h2>
          <nav className='flex flex-col gap-1'>
            <button className='flex items-center gap-3 px-3 py-2 bg-accent/10 text-primary rounded-md font-medium'>
              <BookOpen className='h-4 w-4' /> General Guides
            </button>
            <button className='flex items-center gap-3 px-3 py-2 hover:bg-accent/10 rounded-md transition-colors'>
              <FlaskConical className='h-4 w-4' /> Sample Collection
            </button>
            <button className='flex items-center gap-3 px-3 py-2 hover:bg-accent/10 rounded-md transition-colors'>
              <AlertCircle className='h-4 w-4' /> Critical Values
            </button>
            <button className='flex items-center gap-3 px-3 py-2 hover:bg-accent/10 rounded-md transition-colors'>
              <FileText className='h-4 w-4' /> Billing & Insurance
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <div className='lg:col-span-3 space-y-8'>
          {/* Top Cards for Emergency Info */}
          <section className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <Card className='border-l-4 border-l-primary bg-card'>
              <CardHeader>
                <CardTitle className='text-sm'>Lab Hotline</CardTitle>
                <CardDescription className='text-2xl font-bold text-foreground'>
                  +1 (800) 555-LABS
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className='border-l-4 border-l-secondary bg-card'>
              <CardHeader>
                <CardTitle className='text-sm'>System Status</CardTitle>
                <CardDescription className='text-2xl font-bold text-green-500'>
                  All Systems Operational
                </CardDescription>
              </CardHeader>
            </Card>
          </section>

          {/* Detailed Content with Tabs */}
          <Tabs defaultValue='technicians' className='w-full'>
            <TabsList className='grid w-full grid-cols-2 bg-muted/50'>
              <TabsTrigger value='technicians'>For Lab Technicians</TabsTrigger>
              <TabsTrigger value='providers'>For Clinicians</TabsTrigger>
            </TabsList>

            <TabsContent value='technicians' className='mt-6 space-y-4'>
              <h3 className='text-xl font-semibold'>Standard Operating Procedures</h3>
              <Accordion itemType='single' className='w-full'>
                <AccordionItem value='item-1' className='border-border'>
                  <AccordionTrigger className='hover:text-primary'>
                    Hemolysis & Sample Rejection Policy
                  </AccordionTrigger>
                  <AccordionContent className='text-muted-foreground leading-relaxed'>
                    Samples with Grade 3 hemolysis must be rejected for Potassium and LDH
                    tests. Please document the rejection in the LIS and notify the ward
                    immediately.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-2' className='border-border'>
                  <AccordionTrigger className='hover:text-primary'>
                    Cold Chain Requirements
                  </AccordionTrigger>
                  <AccordionContent className='text-muted-foreground'>
                    Ensure all metabolic panels are stored at 2-8°C. Use calibrated data
                    loggers for transport exceeding 4 hours.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
