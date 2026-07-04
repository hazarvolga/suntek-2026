import Image, { type ImageProps } from 'next/image';

export default function VisualImage({ alt, ...props }: ImageProps) {
  return <Image alt={alt} {...props} />;
}
