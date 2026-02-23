'use client';

import { Hash, Phone, Shield, User } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface IdentityInformationProps {
  id: string;
  role: string;
  phoneNumber: string;
}

export function IdentityInformation({
  id,
  role,
  phoneNumber,
}: IdentityInformationProps) {
  return (
    <Card className='shadow-sm border-border rounded-[20px]'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <User className='w-4 h-4 text-primary' />
          Identity Information
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6 space-y-4'>
        <div className='space-y-1'>
          <p className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
            <Hash className='w-4 h-4' /> Account ID
          </p>
          <p className='text-xs font-mono bg-muted/50 p-2 rounded-md break-all'>
            {id}
          </p>
        </div>

        <div className='space-y-1'>
          <p className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
            <Shield className='w-4 h-4' /> Role
          </p>
          <div className='pt-1'>
            <Badge
              variant={role === 'admin' ? 'destructive' : 'secondary'}
              className='capitalize px-3 py-1 font-semibold'
            >
              {role}
            </Badge>
          </div>
        </div>

        <div className='space-y-1'>
          <p className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
            <Phone className='w-4 h-4' /> Phone Number
          </p>
          <p className='text-sm font-semibold'>{phoneNumber}</p>
        </div>
      </CardContent>
    </Card>
  );
}
