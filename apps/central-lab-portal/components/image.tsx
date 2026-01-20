'use client';

import Image, { type ImageProps as NextImageProps } from 'next/image';
import { type FC, useState } from 'react';

import { useConfig } from '@/providers/config-context';

type Props = NextImageProps & {
  internalAsset?: boolean; // default false
  onFallback?: () => void;
};

const Index: FC<Props> = ({ internalAsset, src: srcProp, onFallback, ...props }) => {
  const { basePath, assetDomain } = useConfig();
  const [src, setSrc] = useState(() => {
    if (internalAsset) {
      return typeof srcProp === 'string' ? `${basePath}${srcProp}` : srcProp;
    }
    return `${assetDomain}/${srcProp}`;
  });

  const handleImageError = () => {
    setSrc(`${basePath}${'/thumbnail.png'}`);
    if (onFallback) onFallback();
  };

  return <Image {...props} alt={props.alt || ''} src={src} onError={handleImageError} />;
};

export default Index;
