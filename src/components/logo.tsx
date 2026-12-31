import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="hearMeOut home" className={cn('flex items-center gap-2 font-headline font-bold text-[1.6rem] tracking-tight text-[#123f39]', className)}>
      <img src="/hearmeout.svg" width="35" height="35" alt="" />
      hearMeOut
    </Link>
  );
}
